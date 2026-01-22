import React, { useState } from "react";
import { nanoid } from "nanoid";
import Todo from "./test-components/Todo";
import Form from "./test-components/Form";
import FilterButton from "./test-components/FilterButton";
import Chat from "./test-components/Chat";
import ChatTest from "./test-components/ChatTest";
import ServiceMain from "./components/ServiceMain";
import { Provider } from "react-redux";

function App(props) {
  return (
    <div>
      <ServiceMain />
    </div>
  );
}

export default App;
