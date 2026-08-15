import { Suspense, type Component } from 'solid-js';
import NavBar from './modules/navbar';
import { Toaster } from 'solid-sonner';

const App: Component<{ children: Element }> = (props) => {
  return (
    <div class="flex min-h-screen">
      <NavBar />
      <main class="flex-1 p-6">
        <Suspense>{props.children}</Suspense>
      </main>
      <Toaster />
    </div>
  );
};

export default App;
