function FeatureCard({ title, description, icon: Icon }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition duration-300">
      <Icon className="text-5xl text-blue-600" />

      <h2 className="text-2xl font-semibold mt-6">
        {title}
      </h2>

      <p className="text-gray-600 mt-4">
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;