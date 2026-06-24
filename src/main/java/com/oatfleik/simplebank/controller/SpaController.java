package com.oatfleik.simplebank.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class SpaController {

    @RequestMapping(value = { "/user-demo/**", "/accounts/**", "/transactions/**" })
    public String spa() {
        return "forward:/index.html";
    }
}
