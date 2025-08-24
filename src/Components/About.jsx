import React from 'react'

const About = () => {
    return (
        <>
 <div className="max-w-3xl bg-[#edf4faa2] shadow-lg rounded-2xl p-4 mx-3 md:container md:mx-auto my-8">
  <h1 className="text-3xl font-bold mb-4 text-black ">
    About This Project
  </h1>

  <p className="text-lg text-gray-700 leading-relaxed mb-4">
    This <span className="font-semibold">Todo App</span> is a simple yet powerful project built using 
    <span className="font-semibold"> React and TailwindCSS</span>.  
    I created this app for <span className="font-semibold">practice, learning </span> 
    and deployed it on <span className="font-semibold">GitHub Pages</span>.
  </p>

  <p className="text-lg text-gray-700 leading-relaxed mb-4">
    With this Todo App, you can easily <span className="font-semibold">add, edit, delete, and complete </span> 
    your daily tasks. It helps you stay <span className="font-semibold">organized and productive </span> in a lightweight and user-friendly way.
  </p>

  <p className="text-lg text-gray-700 leading-relaxed mb-4">
    This project also uses <span className="font-semibold">React Router</span> which allows smooth navigation 
    between different pages (like <span className="italic">Home</span>,<span className="italic">About </span>and <span className="italic">Contact us</span>) 
    without reloading the entire website. This is called a 
    <span className="font-semibold"> Single Page Application (SPA)</span>, which makes the app 
    <span className="font-semibold"> faster and seamless</span>.
  </p>

  <p className="text-lg text-gray-700 leading-relaxed">
    Overall, this project reflects my journey of learning 
    <span className="font-semibold"> modern web development</span> and shows how small apps can be 
    useful while practicing important concepts.
  </p>
</div>


        </>
    )
}

export default About
