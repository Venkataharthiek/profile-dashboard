function StatusPanel({ onStatusChange }) {
  return (
    <div>
      <button onClick={() => onStatusChange("Active")}>Set Active</button>
      <button onClick={() => onStatusChange("Inactive")}>Set Inactive</button>
    </div>
  )
}

export default StatusPanel
