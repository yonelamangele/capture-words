import mysql from 'mysql/promise'
import {config} from 'dotenv'
config()

const pool = mysql.createPool({
  host: process.env.HOST,
  user: process.env.USER,
  database: process.env.DATABASE,
  password: process.env.PASSWORD  
})

export {pool}