export default function StatCard({
  title,
  value,
  icon,
  color
}) {

  return (

    <div className="bg-white p-6 rounded-xl shadow-sm border-l-4"
      style={{ borderColor: color }}>

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 text-sm">

            {title}

          </p>

          <h2 className="text-3xl font-bold mt-3">

            {value ?? 0}

          </h2>

        </div>

        <div
          className="p-3 rounded-full"
          style={{
            backgroundColor: `${color}20`,
            color
          }}
        >

          {icon}

        </div>

      </div>

    </div>

  );
}