import { FormEvent, useEffect, useRef, useState } from "react";
import { Alert, Button, CircularProgress, Dialog, DialogContent, DialogTitle, IconButton, TextField } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/mobile-auth.css";

interface MobileAuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function MobileAuthenticationModal(props: MobileAuthenticationModalProps) {
  const signup = props.signupOpen;
  const open = signup || props.loginOpen;
  const { setAuthMember } = useGlobals();
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const sendingRef = useRef(false);

  useEffect(() => {
    setError("");
    setPassword("");
  }, [open, signup]);

  const close = () => {
    if (sendingRef.current) return;
    if (signup) props.handleSignupClose();
    else props.handleLoginClose();
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sendingRef.current) return;
    if (!username.trim() || !password || (signup && !phone.trim())) {
      setError("Please complete all fields.");
      return;
    }
    sendingRef.current = true;
    setSending(true);
    setError("");
    try {
      const service = new MemberService();
      const credentials = { memberNick: username.trim(), memberPassword: password };
      const member = signup
        ? await service.signup({ ...credentials, memberPhone: phone.trim() })
        : await service.login(credentials);
      setAuthMember(member);
      if (signup) props.handleSignupClose();
      else props.handleLoginClose();
    } catch (err) {
      const data = axios.isAxiosError(err) ? err.response?.data : null;
      const message = data && typeof data === "object" && "message" in data
        ? (data as { message?: unknown }).message : null;
      setError(typeof message === "string" ? message : "Could not connect. Please try again.");
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onClose={close} disableEscapeKeyDown={sending}
      aria-labelledby="rose-mobile-auth-title" maxWidth={false}
      PaperProps={{ className: "rose-mobile-auth" }}>
      <DialogTitle id="rose-mobile-auth-title" className="rose-mobile-auth__title">
        <span>{signup ? "Create account" : "Login"}</span>
        <IconButton aria-label="Close authentication form" onClick={close} disabled={sending}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <form className="rose-mobile-auth__form" onSubmit={submit} aria-busy={sending}>
          <TextField id="rose-mobile-auth-username" label="Username" name="username"
            fullWidth required autoFocus autoComplete="username" value={username}
            onChange={(event) => setUsername(event.target.value)} disabled={sending}
            inputProps={{ autoCapitalize: "none", spellCheck: false }} />
          {signup && <TextField id="rose-mobile-auth-phone" label="Phone number" name="phone"
            type="tel" fullWidth required autoComplete="tel" value={phone}
            onChange={(event) => setPhone(event.target.value)} disabled={sending}
            inputProps={{ inputMode: "tel" }} />}
          <TextField id="rose-mobile-auth-password" label="Password" name="password"
            type="password" fullWidth required autoComplete={signup ? "new-password" : "current-password"}
            value={password} onChange={(event) => setPassword(event.target.value)} disabled={sending} />
          {error && <Alert severity="error">{error}</Alert>}
          <Button type="submit" variant="contained" fullWidth disabled={sending}
            startIcon={sending ? <CircularProgress size={18} color="inherit" /> : undefined}>
            {sending ? "Please wait…" : signup ? "Sign up" : "Login"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
