import { useState } from "react";
import "./App.css";
import { Box } from "./components/box";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amounts, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);

  const options = Object.keys(currencyInfo);

  const convert = () => {
    setConvertedAmount(amounts * currencyInfo[to]);
  };
  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <Box
                label="From"
                amount={amounts}
                currencyOptions={options}
                onCurrencyChange={() => setAmount(amounts)}
                selectCurrency={from}
                onAmountChange={(amounts) => setAmount(amounts)}
              />
            </div>

            {/* <div className="w-full mt-1 mb-4">
                        <Box
                            label="To"
                            amount={convertedAmount}
                            currencyOptions={options}
                            onCurrencyChange={(currency) => setTo(currency)}
                            selectCurrency={from}
                            amountDisable
                        />
                    </div> */}
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
