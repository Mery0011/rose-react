import React from "react";
import { Box, Container, Stack, Tabs } from "@mui/material";
import Typography from "@mui/material/Typography";
import Tab from "@mui/material/Tab";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import "../../../css/help.css";
import "../../../css/mobile-help.css";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import axios from "axios";
import { serverApi } from "../../../lib/config";
import { Link } from "react-router-dom";

export default function HelpPage() {
  const [value, setValue] = React.useState("1");
  const [sending, setSending] = React.useState(false);
  const sendingRef = React.useRef(false);
  const [feedback, setFeedback] = React.useState<{ error: boolean; text: string } | null>(null);

  const handleSend = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("memberNick") || "").trim();
    const email = String(fields.get("memberEmail") || "").trim();
    const message = String(fields.get("memberMsg") || "").trim();
    if (!name || !email || !message) {
      setFeedback({ error: true, text: "Please complete all fields." });
      return;
    }
    sendingRef.current = true;
    setSending(true);
    setFeedback(null);
    try {
      await axios.post(serverApi + "/contact", { name, email, message });
      form.reset();
      setFeedback({ error: false, text: "Your message has been sent. Thank you!" });
    } catch {
      setFeedback({ error: true, text: "Your message could not be sent. Please try again." });
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  /** HANDLERS **/
  const handleChange = (e: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div className={"help-page"}>
      <Container className={"help-container"}>
        <TabContext value={value}>
          <Box className={"help-menu"}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="lab API tabs example"
                className={"table_list"}
              >
                <Tab label="TERMS" value={"1"} />
                <Tab label="FAQ" value={"2"} />
                <Tab label="CONTACT" value={"3"} />
              </Tabs>
            </Box>
          </Box>
          <Stack>
            <Stack className={"help-main-content"}>
              <TabPanel value={"1"}>
                <Stack className={"rules-box"}>
                  <Box className={"rules-frame"}>
                    {terms.map((value, number) => {
                      return <p key={number}>{value}</p>;
                    })}
                  </Box>
                </Stack>
              </TabPanel>
              <TabPanel value={"2"}>
                <Stack className={"accordion-menu"}>
                  {faq.map((value, number) => {
                    return (
                      <Accordion key={number}>
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel1a-content"
                          id="panel1a-header"
                        >
                          <Typography>{value.question}</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography>{value.answer}</Typography>
                        </AccordionDetails>
                      </Accordion>
                    );
                  })}
                </Stack>
              </TabPanel>
              <TabPanel value={"3"}>
                <Stack className={"admin-letter-box"}>
                  <Stack className={"admin-letter-container"}>
                    <Box className={"admin-letter-frame"}>
                      <span>Contact us!</span>
                      <p>Fill out below form to send a message!</p>
                    </Box>
                    <form
                      onSubmit={handleSend}
                      aria-busy={sending}
                      className={"admin-letter-frame"}
                    >
                      <div className={"admin-input-box"}>
                        <label htmlFor="contact-name">Your name</label>
                        <input
                          id="contact-name"
                          type={"text"}
                          name={"memberNick"}
                          required
                          maxLength={100}
                          autoComplete="name"
                          placeholder={"Type your name here"}
                        />
                      </div>
                      <div className={"admin-input-box"}>
                        <label htmlFor="contact-email">Your email</label>
                        <input
                          id="contact-email"
                          type={"email"}
                          name={"memberEmail"}
                          required
                          maxLength={254}
                          autoComplete="email"
                          placeholder={"Type your email here"}
                        />
                      </div>
                      <div className={"admin-input-box"}>
                        <label htmlFor="contact-message">Message</label>
                        <textarea
                          id="contact-message"
                          name={"memberMsg"}
                          required
                          maxLength={5000}
                          placeholder={"Your message"}
                        ></textarea>
                      </div>
                      <Box
                        display={"flex"}
                        justifyContent={"flex-end"}
                        sx={{ mt: "30px" }}
                      >
                        <Button type={"submit"} variant="contained" disabled={sending}>
                          {sending ? "Sending…" : "Send"}
                        </Button>
                      </Box>
                      {feedback && <p role={feedback.error ? "alert" : "status"}>{feedback.text}</p>}
                      {feedback && !feedback.error && (
                        <Box sx={{ mt: 1 }}>
                          <Button component={Link} to="/" variant="outlined">
                            Back to Home
                          </Button>
                        </Box>
                      )}
                    </form>
                  </Stack>
                </Stack>
              </TabPanel>
            </Stack>
          </Stack>
        </TabContext>
      </Container>
    </div>
  );
}
