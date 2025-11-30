"use client";
import React, { useEffect, useState } from "react";
import "../loginRegister/auth.css";
import { useDispatch, useSelector } from "react-redux";
import { getCheckLogin, getUser } from "@/app/redux/features/user/userSlice";
import Alert from "@mui/material/Alert";

const LoginRegister = ({ name }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [age, setAge] = useState("0");
  const { error } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  const getLogin = (e) => {
    e.preventDefault();
    const person = {
      email: email,
      password: password,
    };

    dispatch(getUser()).then(() => {
      dispatch(getCheckLogin(person));
    });

    setEmail("");
    setPassword("");
  };
  const getRegister = (e) => {
    e.preventDefault();

    let person = {
      email: email,
      password: password,
      age: age,
      firstname: firstname,
      lastname: lastname,
    };
    console.log(person);

    setEmail("");
    setPassword("");
    setAge("0");
    setLastname("");
    setFirstname("");
  };

  useEffect(() => {
    dispatch(getUser());
  }, []);


  return (
    <main>
      <div className="formLogin">
        <div className="headingForm">{name ? name + "" : "Log in"}</div>
        <div className="containerForm">
          {error && (
            <Alert
              variant="filled"
              severity="error"
              style={{ marginBottom: "10px" }}
            >
              {error}
            </Alert>
          )}
          <form className="form">
            {name ? (
              <>
                <input
                  required
                  className="input"
                  type="text"
                  name="Firstname"
                  id="Firstname"
                  value={firstname}
                  placeholder="Firstname"
                  onChange={(e) => setFirstname(e.target.value)}
                />
                <input
                  required
                  className="input"
                  type="text"
                  name="Lastname"
                  id="Lastname"
                  value={lastname}
                  placeholder="Lastname"
                  onChange={(e) => setLastname(e.target.value)}
                />
                <input
                  required
                  className="input"
                  type="number"
                  name="Age"
                  id="Age"
                  value={age}
                  placeholder="Age"
                  onChange={(e) =>
                    setAge(e.target.value <= 0 ? 0 : e.target.value)
                  }
                />
              </>
            ) : null}

            <input
              required
              className="input"
              type="text"
              name="email"
              id="email"
              value={email}
              placeholder="E-mail"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              required
              className="input"
              type="password"
              name="password"
              id="password"
              value={password}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <span className="forgot-password">
              <a href="#">Forgot Password ?</a>
            </span>
            <input
              onClick={name ? getRegister : getLogin}
              className="login-button"
              type="submit"
              defaultValue="Sign In"
            />
          </form>
        </div>
      </div>
    </main>
  );
};

export default LoginRegister;
