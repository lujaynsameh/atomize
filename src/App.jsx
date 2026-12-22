import Header from "./Header.jsx";
import { blocks } from "./data.js";

function App() {
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].title === "Study for Math exam") {
      console.log(blocks[i].title);
    }
  }
  return (
    //add component
    <Header></Header>
  );
}

export default App;
