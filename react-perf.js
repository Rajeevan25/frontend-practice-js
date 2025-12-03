// ------------------------------
// 1. React.memo
// ------------------------------
const UserCard = React.memo(function UserCard({ name }) { // prevents re-render if props don't change
  console.log("UserCard rendered");  
  return <div>{name}</div>;   // Simulate a user card component
});

// ------------------------------
// 2. useCallback
// ------------------------------
function ButtonComponent() {
  const handleClick = React.useCallback(() => {   // memoized function
    console.log("Clicked!");
  }, []);

  return <button onClick={handleClick}>Click</button>;  // Button using the memoized click handler
}

// ------------------------------
// 3. useMemo (expensive computation)
// ------------------------------
function FilterComponent({ list }) {
  const filtered = React.useMemo(() => {   // memoized computation  
    return list.filter((item) => item.active);  // Simulate an expensive filter operation
  }, [list]);

  return (
    <ul>
      {filtered.map((item) => (
        <li key={item.id}>{item.value}</li>
      ))}
    </ul>
  );
}

// ------------------------------
// 4. Avoid unnecessary state
// ------------------------------
function NameComponent({ first, last }) {
  const fullName = `${first} ${last}`;  // derive fullName directly instead of storing in state

  return <div>{fullName}</div>;
}

// ------------------------------
// 5. Keep state local to prevent re-renders
// ------------------------------
function Parent() {
  return (
    <div>
      <LocalCounter />
      <LocalCounter />
    </div>
  );
}

function LocalCounter() {
  const [count, setCount] = React.useState(0);

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

// ------------------------------
// 6. React.lazy + Suspense
// ------------------------------
const Chart = React.lazy(() => import("./Chart"));

function LazyExample() {
  return (
    <React.Suspense fallback={<p>Loading...</p>}>
      <Chart />
    </React.Suspense>
  );
}

// ------------------------------
// 7. Virtualized list (react-window)
// ------------------------------
import { FixedSizeList as List } from "react-window";

function VirtualizedList({ items }) {
  return (
    <List
      height={200}
      width={300}
      itemCount={items.length}
      itemSize={40}
    >
      {({ index, style }) => (
        <div style={style}>{items[index]}</div>
      )}
    </List>
  );
}

// ------------------------------
// 8. Avoid inline objects & functions
// ------------------------------
const buttonStyle = { color: "red", padding: 10 };

function InlineExample() {
  const handleClick = React.useCallback(() => {
    console.log("Clicked!");
  }, []);

  return <button style={buttonStyle} onClick={handleClick}>Press</button>;
}

// ------------------------------
// 9. Memoized context value
// ------------------------------
const AppContext = React.createContext();

function AppProvider({ children }) {
  const [count, setCount] = React.useState(0);

  const value = React.useMemo(() => ({ count, setCount }), [count]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

function ChildComponent() {
  const { count } = React.useContext(AppContext);
  return <p>{count}</p>;
}

// ------------------------------
// 10. Debounce (typing)
// ------------------------------
function SearchBox() {
  const [value, setValue] = React.useState("");

  const debouncedUpdate = React.useMemo(() => {
    return _.debounce((val) => {
      console.log("Search:", val);
    }, 300);
  }, []);

  const handleChange = (e) => {
    setValue(e.target.value);
    debouncedUpdate(e.target.value);
  };

  return <input value={value} onChange={handleChange} />;
}
