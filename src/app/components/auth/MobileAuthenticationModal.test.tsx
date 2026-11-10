import React from "react";
import { act } from "react-dom/test-utils";
import { cleanup, render } from "@testing-library/react";
import MobileAuthenticationModal from "./MobileAuthenticationModal";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";

// The installed React Testing Library exports fireEvent, but its legacy typings omit it.
const fireEvent: {
  change: (element: HTMLElement, event: { target: { value: string } }) => boolean;
  submit: (element: HTMLElement) => boolean;
} = require("@testing-library/react").fireEvent;

const mockSetAuthMember = jest.fn();
jest.mock("../../hooks/useGlobals", () => ({
  useGlobals: () => ({ setAuthMember: mockSetAuthMember }),
}));

afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
  mockSetAuthMember.mockClear();
});

const makeProps = (signup = false) => ({
  signupOpen: signup,
  loginOpen: !signup,
  handleSignupClose: jest.fn(),
  handleLoginClose: jest.fn(),
});

test("mobile login sends credentials once and signs the member in", async () => {
  let resolveLogin!: (member: Member) => void;
  const login = jest.spyOn(MemberService.prototype, "login").mockReturnValue(
    new Promise((resolve) => { resolveLogin = resolve; }),
  );
  const props = makeProps();
  const view = render(<MobileAuthenticationModal {...props} />);
  fireEvent.change(view.getByLabelText(/Username/), { target: { value: " tester " } });
  const password = view.getByLabelText(/Password/);
  expect(password).toHaveAttribute("type", "password");
  fireEvent.change(password, { target: { value: "test-password" } });
  const form = password.closest("form")!;
  fireEvent.submit(form);
  fireEvent.submit(form);
  expect(login).toHaveBeenCalledTimes(1);
  expect(login).toHaveBeenCalledWith({ memberNick: "tester", memberPassword: "test-password" });
  const member = { memberNick: "tester" } as Member;
  await act(async () => { resolveLogin(member); });
  expect(mockSetAuthMember).toHaveBeenCalledWith(member);
  expect(props.handleLoginClose).toHaveBeenCalledTimes(1);
});

test("a rejected mobile login keeps the form open and preserves input for retry", async () => {
  jest.spyOn(MemberService.prototype, "login").mockRejectedValue({
    isAxiosError: true, response: { data: { message: "Wrong password" } },
  });
  const props = makeProps();
  const view = render(<MobileAuthenticationModal {...props} />);
  const username = view.getByLabelText(/Username/);
  const password = view.getByLabelText(/Password/);
  fireEvent.change(username, { target: { value: "tester" } });
  fireEvent.change(password, { target: { value: "incorrect" } });
  await act(async () => { fireEvent.submit(password.closest("form")!); });
  expect(view.getByRole("alert")).toHaveTextContent("Wrong password");
  expect(username).toHaveValue("tester");
  expect(password).toHaveValue("incorrect");
  expect(props.handleLoginClose).not.toHaveBeenCalled();
  expect(mockSetAuthMember).not.toHaveBeenCalled();
});

test("mobile signup uses a telephone field and submits the phone number", async () => {
  const member = { memberNick: "new-user" } as Member;
  const signup = jest.spyOn(MemberService.prototype, "signup").mockResolvedValue(member);
  const props = makeProps(true);
  const view = render(<MobileAuthenticationModal {...props} />);
  const phone = view.getByLabelText(/Phone number/);
  expect(phone).toHaveAttribute("type", "tel");
  fireEvent.change(view.getByLabelText(/Username/), { target: { value: "new-user" } });
  fireEvent.change(phone, { target: { value: " 01012345678 " } });
  const password = view.getByLabelText(/Password/);
  expect(password).toHaveAttribute("type", "password");
  fireEvent.change(password, { target: { value: "test-password" } });
  await act(async () => { fireEvent.submit(password.closest("form")!); });
  expect(signup).toHaveBeenCalledWith({
    memberNick: "new-user", memberPhone: "01012345678", memberPassword: "test-password",
  });
  expect(mockSetAuthMember).toHaveBeenCalledWith(member);
  expect(props.handleSignupClose).toHaveBeenCalledTimes(1);
});
