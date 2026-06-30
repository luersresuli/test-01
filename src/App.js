import NewComp from './NewComp';
import CompRi from './CompRi';
import NavigationBar from './NavigationBar';
import CarouselNew from './CarouselNew';
import GridNew from './GridNew';
import CardsNew from './CardsNew';
import ParentGrid from './ParentGrid';
import NewForm from './NewForm';
function App() {
  return (
    <div>
     <NavigationBar/>
    <CarouselNew/>
    <GridNew/>
    <CardsNew/>
      <NewComp/>
      <CompRi/>
      <ParentGrid/>
      <NewForm/>

    </div>
  );
}

export default App;
