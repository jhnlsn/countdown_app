import { useState, useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import CountdownList from './components/CountdownList'
import AddEventForm from './components/AddEventForm'
import FullScreenCountdown from './components/FullScreenCountdown'
import { generateRandomColor } from './utils/colorUtils'
import { loadEvents, saveEvents } from './utils/eventStorage'
import './styles/App.css'

function App() {
  const [events, setEvents] = useState(loadEvents)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [editingEvent, setEditingEvent] = useState(null)

  // Only write after user changes, never on mount after a failed read.
  const commitEvents = (nextEvents) => {
    setEvents(nextEvents)
    saveEvents(nextEvents)
  }

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isModalOpen])

  const addEvent = (newEvent) => {
    const event = {
      id: Date.now(),
      ...newEvent,
      color: generateRandomColor(),
      createdAt: new Date().toISOString()
    }
    commitEvents([...events, event])
    setIsModalOpen(false) // Close modal after adding event
  }

  const updateEvent = (id, updatedData) => {
    commitEvents(events.map(event => {
      if (event.id === id) {
        return {
          ...event,
          ...updatedData,
          // Preserve original properties
          id: event.id,
          color: event.color,
          createdAt: event.createdAt
        }
      }
      return event
    }))
    setIsModalOpen(false)
    setEditingEvent(null)
  }

  const deleteEvent = (id) => {
    commitEvents(events.filter(event => event.id !== id))
  }

  const handleEventClick = (event) => {
    setSelectedEvent(event)
  }

  const handleEditEvent = (event) => {
    setSelectedEvent(null) // Close full-screen view
    setEditingEvent(event) // Set event to edit
    setIsModalOpen(true) // Open modal
  }

  const closeFullScreen = () => {
    setSelectedEvent(null)
  }

  return (
    <div className="app">
      <main className="app-main">
        <CountdownList
          events={events}
          onDeleteEvent={deleteEvent}
          onEventClick={handleEventClick}
        />

        <button
          className="add-button"
          onClick={() => setIsModalOpen(true)}
          aria-label="Add new event"
        >
          +
        </button>

        {isModalOpen && (
          <div className="modal-overlay" onClick={() => {
            setIsModalOpen(false)
            setEditingEvent(null)
          }}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close"
                onClick={() => {
                  setIsModalOpen(false)
                  setEditingEvent(null)
                }}
                aria-label="Close modal"
              >
                ×
              </button>
              <AddEventForm
                onAddEvent={addEvent}
                onUpdateEvent={updateEvent}
                editingEvent={editingEvent}
              />
            </div>
          </div>
        )}

        {selectedEvent && (
          <FullScreenCountdown
            event={selectedEvent}
            onClose={closeFullScreen}
            onEdit={handleEditEvent}
          />
        )}
      </main>
      <Analytics />
      <SpeedInsights />
    </div>
  )
}

export default App
