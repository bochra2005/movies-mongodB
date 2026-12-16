import Joi from "joi"
import mongoose from "mongoose"
import { IMovieInput } from "../models/movies.models.js"



// the body of the post / put /pi/movies
export const movieSchema = Joi.object<IMovieInput>({
  title: Joi.string().min(3).max(30).required(),
  year:Joi.number().integer().min(1888).max(2100).required() ,
  genres: Joi.array().items(Joi.string().trim().min(1).required()),
  durationMinutes:Joi.number().integer().min(1).required(),
  synopsis: Joi.string().required(),
  posterUrl:Joi.string() ,

})
