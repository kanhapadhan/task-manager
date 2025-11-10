import Home from "./pages/Home";
import Container from "./components/layout/Container";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";

function App() {
  return (
    <>
      <Header title="TaskFlow" />
      <Container>
        <Home />
      </Container>
      <Footer year={2025} company="Kanha" />
    </>
  );
}
export default App;
