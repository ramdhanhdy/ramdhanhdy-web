import { useSearchParams } from 'react-router-dom';
import Overview3D from '../components/work/Overview3D';
import IndexList from '../components/work/IndexList';
import ViewToggle from '../components/ViewToggle';
import Meta from '../components/Meta';
import { projects } from '../lib/content';

export default function Work() {
  const [searchParams, setSearchParams] = useSearchParams();
  const view = searchParams.get('view') === 'index' ? 'index' : 'overview';

  const handleViewChange = (nextView) => {
    if (nextView === 'index') {
      setSearchParams({ view: 'index' }, { replace: true });
      return;
    }

    setSearchParams({}, { replace: true });
  };

  return (
    <div className="page-bg w-full h-screen h-dvh overflow-hidden flex flex-col relative bg-black">
      <Meta />

      <ViewToggle view={view} onChange={handleViewChange} />

      {/* Render the selected view */}
      {view === 'overview' ? <Overview3D items={projects} basePath="/work" /> : <IndexList />}
    </div>
  );
}
