import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Calender.css";

function Calender() {
  const [selectedDate, setselectedDate] = useState(new Date());
  const [eventName, setEventName] = useState("");
  const [events, setEvents] = useState([]);

  const handleClick = () => {
    if (!eventName || !selectedDate) return;
    else {
      const eventDate = selectedDate.toDateString();
      setEvents((prev) => [
        ...prev,
        { id: new Date().getTime(), date: eventDate, name: eventName },
      ]);
      setEventName("");
    }
  };

  const handleEdit = (id) => {
    const eventIndex = events.findIndex((event) => event.id === id);
    const selectedEvent = events[eventIndex];
    const newName = prompt("Enter the Event name :", selectedEvent.name);
    const newDate = prompt("Enter the Event Date :", selectedEvent.date);
    if (!newName || !newDate) {
      alert("Please enter valid name and date.");
      return;
    }
    const newDateobject = new Date(newDate);
    setselectedDate(newDateobject);

    const updatedEvents = [...events];
    updatedEvents[eventIndex] = {
      ...updatedEvents[eventIndex],
      date: newDateobject.toDateString(),
      name: newName,
    };
    setEvents(updatedEvents);
  };
  const handleDelete = (id) => {
    const filteredarray = events.filter((event) => event.id !== id);
    setEvents(filteredarray);
  };
  const handleDayClick = (date) => {
    setselectedDate(date);
  };
  return (
    <main className="calendar-app">
      <h1>Event Calendar</h1>

      <h2>Today : {new Date().toDateString()}</h2>
      <section className="calendar-wrapper">
        <Calendar
          onChange={setselectedDate}
          value={selectedDate}
          onClickDay={handleDayClick}
          tileClassName={({ date, view }) => {
            if (view === "month") {
              const dateString = date.toDateString();
              return events.find((event) => event.date === dateString)
                ? "event-date"
                : null;
            }
          }}
        />
      </section>

      <section className="event-input">
        <label htmlFor="eventNameInput" className="sr-only">
          Enter Event Name
        </label>
        <input
          type="text"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          placeholder="Enter the Event"
        />
        <h2>Selected Date :{selectedDate.toDateString()}</h2>
        <button onClick={handleClick}>Add Event</button>
      </section>
      <section className="selected-date-events">
        <h2>Show Events As per the date selected on the Calender</h2>
        {events.filter((event) => event.date === selectedDate.toDateString())
          .length === 0 ? (
          <p>No events for this date.</p>
        ) : (
          <ul>
            <ul>
              {events
                .filter((event) => event.date === selectedDate.toDateString())
                .map((event) => (
                  <li key={event.id} className="event-item">
                    <span>{event.name}</span>
                    <span>{event.date}</span>
                    <div className="event-buttons">
                      <button
                        onClick={() => handleEdit(event.id)}
                        aria-label={`Edit event: ${event.name}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(event.id)}
                        aria-label={`Delete event: ${event.name}`}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
            </ul>
          </ul>
        )}
      </section>
      <section className="all-events">
        <h2>Show All Events</h2>
        {events.length === 0 ? (
          <p>No events added yet.</p>
        ) : (
          <ul>
            {events.map((event) => {
              return (
                <div key={event.id}>
                  <li>
                    {event.date} : {event.name}
                  </li>
                </div>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}

export default Calender;
