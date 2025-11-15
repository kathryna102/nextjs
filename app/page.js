import Counter from "./components/Counter";
import InfoParagraph from "./components/InfoParagraph";
import Store from "./components/Store";

export default function Home() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>NextJS Assignment</h1>

      <h2>Counters</h2>
      <Counter increment={1} color="lightblue" />
      <Counter increment={2} color="lightgreen" />

      <h2>Project Info</h2>
      <InfoParagraph />

      <h2>Store Search</h2>
      <Store />
    </main>
  );
}