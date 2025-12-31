import React from "react";

const Homepage: React.FC = () => {
  return (
    <main className="container mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4 text-primary">Welcome</h2>
            <p className="text-gray-700 mb-6">
              This is a React app built with TypeScript, Tailwind CSS, Redux
              Toolkit, Axios, and SCSS.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
export default Homepage;
