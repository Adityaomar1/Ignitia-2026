import schedule from "../data/schedule";

function Schedule() {
  return (
    <section className="py-16 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8">Schedule</h2>
      <ul className="max-w-xl mx-auto space-y-4">
        {schedule.map((s) => (
          <li key={s.id} className="bg-white p-4 rounded-lg shadow-md">
            <strong>{s.time}</strong>: {s.event}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Schedule;
