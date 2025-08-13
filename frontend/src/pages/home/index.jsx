import { PipelineActions, PipelineToolbar, PipelineCanvas } from "./components";

const Home = () => {
  return (
    <div>
      <PipelineToolbar />
      <PipelineCanvas />
      <PipelineActions />
    </div>
  );
};

export default Home;
