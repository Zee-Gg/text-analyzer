"use client"

import { useState } from "react"

export default function TextAnalyzer(){
    const [text , settext] = useState("")
    console.log("text",text);
    const characters = text.length;
    const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    const sentenceCount = text.split(/[.!?]+/).filter((s) => s.trim() !== "").length;
    return(
        <div>
            <textarea placeholder="Enter yout text" onChange={e =>settext(e.target.value)}></textarea>
            <h1>Characters:{characters}</h1>
            <h1>Word Count:{wordCount}</h1>
            <h1>Sentence Count:{sentenceCount}</h1>
            </div>
    )
}