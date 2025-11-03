const { useState } = React;

export function EventRSVPForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [numOfAtten, setAttendees] = useState("");
  const [dietryPreference, setDietryPreference] = useState("");
  const [btnClicked, setBtnClicked] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // ✅ must have parentheses
    setSubmitted(true); // show output after form submit
  };

  // ✅ This function will display the submitted information
  function showOutput() {
    return (
      <>
        <h2>RSVP Submitted!</h2>
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Number of attendees:</strong> {numOfAtten}</p>
        <p><strong>Dietary preferences:</strong> {dietryPreference || "None"}</p>
        <p>
          <strong>Bringing additional guests:</strong>{" "}
          {btnClicked ? "Yes" : "No"}
        </p>
      </>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <label htmlFor="attendees">Number of Attendees</label>
        <input
          id="attendees"
          type="number"
          min="1"
          required
          value={numOfAtten}
          onChange={(e) => setAttendees(e.target.value)}
        />
        <br />

        <label htmlFor="dietary-preferences">
          Dietary Preferences (optional)
        </label>
        <input
          id="dietary-preferences"
          type="text"
          value={dietryPreference}
          onChange={(e) => setDietryPreference(e.target.value)}
        />
        <br />

        <label htmlFor="areguests">
          <input
            id="areguests"
            type="checkbox"
            checked={btnClicked}
            onChange={(e) => setBtnClicked(e.target.checked)}
          />
          Bringing additional guests
        </label>
        <br />

        <button type="submit">Submit</button>
      </form>

      {/* ✅ Show output after submit */}
      {submitted && showOutput()}
    </>
  );
}
