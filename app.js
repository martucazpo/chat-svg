import express from "express"
import cors from "cors"
import { GoogleGenAI } from "@google/genai"
import dotenv from "dotenv"

if(process.env.NODE_ENV !== "production"){
  dotenv.config() 
}



const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.post("/", async (req, res) => {
    console.log('HERE IS THE REQ BODY MESSAGE MAYBE...', req.body.message)
    // working...text is getting to here
  try {
    const userText = req.body.message
    console.log('USER TEXT HOPEFULLY', userText)
    // working...text is getting to here too!
    if (!userText) {
      return res.status(400).json({ error: "No message was provided by user." })
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: userText }] }],
    })

    return res.json({ reply: response.text })
  } catch (err) {
    // im getting an error that's showing up in the ui as this'Error: exception TypeError: fetch failed sending request' soooo it's at least hitting this catch after trying to reach out to gemini...maybe?
    return res.status(500).json({ error: 'error from HERE' + err.message })
  }
})

const PORT = process.env.PORT || 8000
app.listen(PORT, () => {
  console.log(`No Goose on the Loose on Port ${PORT}`)
})