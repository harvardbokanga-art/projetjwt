import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function register(req, resp) {
  try {
    const { userName, password } = req.body;

    if (!userName || !password) {
      return resp.status(400).json("Champs obligatoires");
    }

    const existingUser = await User.findOne({ userName: userName });
    if (existingUser) {
      return resp.status(409).json("Utilisateur deja existant");
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    await User.create({
      userName: userName,
      password: hashedPassword,
      role: "USER"
    });

    return resp.status(201).json("User bien enregistre");
  } catch (error) {
    console.error(error);
    return resp.status(500).json("Erreur serveur");
  }
}

export async function login(req, resp) {
  try {
    const { userName, password } = req.body;

    if (!userName || !password) {
      return resp.status(400).json("Champs obligatoires");
    }

    const user = await User.findOne({ userName: userName });
    if (!user) {
      return resp.status(401).json("Identifiants incorrects");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return resp.status(401).json("Identifiants incorrects");
    }

    const token = jwt.sign(
      {
        username: userName,
        role: user.role
      },
      process.env.SECRET,
      {
        algorithm: "HS256",
        expiresIn: "1h"
      }
    );

    return resp.json(token);
  } catch (error) {
    console.error(error);
    return resp.status(500).json("Erreur serveur");
  }
}