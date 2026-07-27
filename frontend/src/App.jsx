import AppRoutes from "./routes/AppRoutes";
import { CouponTransferProvider } from "./context/CouponTransferContext";

function App() {
  return (
    <CouponTransferProvider>
      <AppRoutes />
    </CouponTransferProvider>
  );
}

export default App;
