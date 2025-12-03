const React = require("react");
const ReactDOMServer = require("react-dom/server");

// ------------------------
// Child Component
// ------------------------
const Child = React.memo(({ onClick }) => {
  console.log("Child rendered");
  return null; // We don't render anything in terminal
});

// ------------------------
// Parent Component
// ------------------------
function Parent() {
  const [value, setValue] = React.useState(0);

  // Memoized function
  const handleClick = React.useCallback(() => {
    console.log("Child function called");
  }, []);

  // Simulate Parent re-render
  console.log(`Parent render with value: ${value}`);
  return <Child onClick={handleClick} />;
}

// ------------------------
// Simulate rendering multiple times
// ------------------------
const App = () => <Parent />;

// First render
ReactDOMServer.renderToString(<App />);

// Simulate state update
ReactDOMServer.renderToString(<App />);
