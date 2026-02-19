import { useState } from "react"
import ProfileCard from "../components/ProfileCard"
import StatusPanel from "../components/StatusPanel"

function Dashboard() {
  const [user, setUser] = useState({
    name: "Harthiek",
    role: "Student",
    status: "Active"
  })

  const handleStatusChange = (newStatus) => {
    setUser({ ...user, status: newStatus }) // updates state
  }

  return (
    <div>
      <h2>Profile Dashboard</h2>
      <ProfileCard name={user.name} role={user.role} status={user.status} />
      <StatusPanel onStatusChange={handleStatusChange} />
    </div>
  )
}

export default Dashboard
