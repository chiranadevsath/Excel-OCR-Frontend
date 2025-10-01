"use client"
import React, { useState } from 'react'

const Page = () => {
    const [file, setFile] = useState(null)

    const handleFileChange = (e) => {
        setFile(e.target.files[0]) // store the first selected file
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (file) {
            console.log("File uploaded:", file)
            // You can now send this file to a backend using FormData
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="file"
                    id="myFile"
                    name="filename"
                    onChange={handleFileChange}
                />
                <input type="submit" />
            </form>

            {/* Show the file name if uploaded */}
            {file && <p>Selected File: {file.name}</p>}
        </div>
    )
}

export default Page
