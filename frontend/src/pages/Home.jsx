import React from 'react';
import Hero from "../components/Hero";
import Biography from "../components/Biography";
import Department from "../components/Departments";
import MessageForm from "../components/MessageForm";

const Home = () => {
  return <>
  <Hero title={
    `Welcome to compassionate care — where your health and healing come first`
    }
     imageUrl={"hero.png"}
     />
  <Biography imageUrl={"/About.png"}/>
  <Department/>
  <MessageForm/>
  </>
  
};

export default Home;
