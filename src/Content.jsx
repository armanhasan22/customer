import React, { useState, useEffect } from 'react';
import CustomerTickets from './CustomerTickets';
import Status from './Status';
import Banner from './Banner';
import { toast } from 'react-toastify';

const Content = () => {
  const [tickets, setTickets] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [resolved, setResolved] = useState([]);

  useEffect(() => {
    fetch("/Tickets.json")
      .then(res => res.json())
      .then(data => setTickets(data));
  }, []);

  const moveToTasks = (ticket) => {
    if (!tasks.find(t => t.id === ticket.id)) {
      setTasks([...tasks, ticket]);
      toast("Added to Task");
    }
  };

  const completeTask = (ticket) => {
    setResolved([...resolved, ticket]);
    setTasks(tasks.filter(t => t.id !== ticket.id));
    setTickets(tickets.filter(t => t.id !== ticket.id));
    toast("Added to resolved tasks");
  };

  return (
    <div className="space-y-10">
      {/* <Banner inProgressCount={tasks.length} resolvedCount={resolved.length} /> */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-15 p-4">
        <CustomerTickets tickets={tickets} onClick={moveToTasks} />
        <Status tasks={tasks} resolved={resolved} onComplete={completeTask} />
      </div>
    </div>
  );
};

export default Content;