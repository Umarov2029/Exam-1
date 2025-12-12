import React from 'react'

const Button = ({ text }) => {
    return (
        <div>
            <button style={{ padding: "8px 16px", backgroundColor: "#0075FF", borderRadius: "10px", color: "white" }}>{text}</button>
        </div>
    )
}

export default Button
