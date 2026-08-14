"use client";

export default function Particles() {
  const particles = [
    { top: "10%", left: "15%" },
    { top: "20%", left: "70%" },
    { top: "45%", left: "60%" },
    { top: "70%", left: "20%" },
    { top: "80%", left: "85%" },
  ];

  return (
    <>
      {particles.map((particle, index) => (
        <div
          key={index}
          className="absolute w-2 h-2 bg-blue-400 rounded-full animate-pulse"
          style={particle}
        />
      ))}
    </>
  );
}