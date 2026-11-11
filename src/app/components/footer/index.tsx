import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import styled from "styled-components";
import "../../../css/mobile-footer.css";

const Footers = styled.footer`
  width: 100%;
  height: 590px;
  display: flex;
  background: #343434;
  background-size: cover;
`;

export default function Footer() {
    const authMember = null;

    return (
        <Footers className="rose-footer">
            <Container>
                <Stack className="rose-footer__content" flexDirection={"row"} sx={{ mt: "94px" }}>
                    <Stack className="rose-footer__brand" flexDirection={"column"} style={{ width: "340px" }}>
                        <Box>
                            <img width={"100px"} src={"/icons/rose-logo.svg"} />
                        </Box>
                        <Box className={"foot-desc-txt"}>
                            Rose wish you live, enjoy, feel the each second of your life!
                        </Box>
                        <Box className="sns-context">
                            <img src={"/icons/facebook.svg"} />
                            <img src={"/icons/twitter.svg"} />
                            <img src={"/icons/instagram.svg"} />
                            <img src={"/icons/youtube.svg"} />
                        </Box>
                    </Stack>
                    <Stack className="rose-footer__sections" sx={{ ml: "288px" }} flexDirection={"row"}>
                        <Stack>
                            <Box>
                                <Box className={"foot-category-title"}>Sections</Box>
                                <Box className={"foot-category-link"}>
                                    <Link to="/">Home</Link>
                                    <Link to="/products">Products</Link>
                                    {authMember && <Link to="/orders">Orders</Link>}
                                    <Link to="/help">Help</Link>
                                </Box>
                            </Box>
                        </Stack>
                        <Stack className="rose-footer__contact" sx={{ ml: "100px" }}>
                            <Box>
                                <Box className={"foot-category-title"}>Find us</Box>
                                <Box
                                    flexDirection={"column"}
                                    sx={{ mt: "20px" }}
                                    className={"foot-category-link"}
                                    justifyContent={"space-between"}
                                >
                                    <Box flexDirection={"row"} className={"find-us"}>
                                        <span>L.</span>
                                        <div>Busan, South Korea</div>
                                    </Box>
                                    <Box className={"find-us"}>
                                        <span>P.</span>
                                        <div>+8210 2612 0000</div>
                                    </Box>
                                    <Box className={"find-us"}>
                                        <span>E.</span>
                                        <div>rosecoffee.art@gmail.com</div>
                                    </Box>
                                    <Box className={"find-us"}>
                                        <span>H.</span>
                                        <div>10:00 am - 10:00 pm</div>
                                    </Box>
                                </Box>
                            </Box>
                        </Stack>
                    </Stack>
                </Stack>
                <Stack
                    className="rose-footer__divider"
                    style={{ border: "1px solid #C5C8C9", width: "100%", opacity: "0.2" }}
                    sx={{ mt: "80px" }}
                ></Stack>
                <Stack className={"copyright-txt"}>
                    © Copyright Rose Global, All rights reserved.
                </Stack>
            </Container>
        </Footers>
    );
}
