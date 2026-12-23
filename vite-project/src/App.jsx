import { useState } from "react"

function App() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loggedIn, setLoggedIn] = useState(false)

const[message,setMessage] = useState("")
  if (loggedIn) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
       <h2>Smart CRM Dashboard</h2>
<p>Welcome to Smart CRM System using Python</p>

<div style={{ display: "flex", gap: "10px" }}>
  <div style={{ background: "#e3f2fd", padding: "15px", borderRadius: "8px", flex: 1 }}>
    <h3>Total Customers</h3><p>120</p>
  </div>
  <div style={{ background: "#e8f5e9", padding: "15px", borderRadius: "8px", flex: 1 }}>
    <h3>New Leads</h3><p>45</p>
  </div>
  <div style={{ background: "#fff3e0", padding: "15px", borderRadius: "8px", flex: 1 }}>
    <h3>Total Sales</h3><p>₹ 85,000</p>
  </div>
  <div style={{ background: "#fce4ec", padding: "15px", borderRadius: "8px", flex: 1 }}>
    <h3>Pending Tasks</h3><p>8</p>
  </div>
</div>

<h3 style={{ marginTop: "20px" }}>Recent Customers</h3>
<table border="1" cellPadding="8" style={{ width: "100%" }}>
  <tr><th>Name</th><th>Phone</th><th>Email</th><th>Status</th></tr>
  <tr><td>Venni</td><td>9876543210</td><td>venni@gmail.com</td><td>Active</td></tr>
  <tr><td>Priya</td><td>9876543211</td><td>priya@gmail.com</td><td>New Lead</td></tr>
</table>

<button onClick={() => setLoggedIn(false)} style={{ marginTop: "20px" }}>Logout</button> 
        
        
      </div>
    )
  }

  return (
    <div style={{ maxWidth: "350px", margin: "100px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "10px", textAlign: "center" }}>
      <h1 style={{fontSize:"24px",lineHeight:"1.3",textAlign:"center"}}>Smart CRM System Using Python</h1>
     
      <input
        style={{ width: "90%", padding: "10px", margin: "10px 0" }}
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />
      <input
        style={{ width: "90%", padding: "10px", margin: "10px 0" }}
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button
        style={{ padding: "10px 30px", marginTop: "10px", background: "black", color: "white", border: "none", borderRadius: "5px" }}
        onClick={() => {
          
          if (username && password) {setMessage("Login Successfully!"); setLoggedIn(true)}
          else alert("Username & Password podu da!")
        }}
      >
        Login
      </button>
      <p style={{textAlign: "center", marginTop: "10px"}}>
  <span onClick={() => alert("Create Account")} style={{color: "blue", cursor: "pointer"}}>Create Account</span>
  {" | "}
  <span onClick={() => alert("Forgot Password")} style={{color: "blue", cursor: "pointer"}}>Forgot Password</span>
</p>
    </div>
  )
}

export default App