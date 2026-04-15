import { useState } from "react"

const CounterApp = () => {


    const [count, setCount] = useState(0);


    const increment = () => {
        setCount(count + 1)
    }
    const decrement = () => {
        if (count > 0) {
            setCount(count - 1);
        } else {
            alert("Counter cannot go below zero!");
        }
    }

    const reset = () => {
        setCount(0)
    }
    const buttonStyle = {
        padding: '10px 20px',
        fontSize: '16px',
        cursor: 'pointer',
    };

    return (
        <>
        <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
            <h1>Counter App</h1>

            {/* Dynamic display of count */}
            <h2 style={{ fontSize: '3rem', color: count === 0 ? 'red' : 'green' }}>
                {count}
            </h2>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button onClick={increment} style={buttonStyle}>Increment</button>

                {/* We can also disable the button if count is 0 for better UX */}
                <button
                    onClick={decrement}
                    style={buttonStyle}
                // disabled={count === 0}
                >
                    Decrement
                </button>

                <button onClick={reset} style={{ ...buttonStyle, backgroundColor: '#e74c3c', color: 'white' }}>
                    Reset
                </button>
            </div>
        </div>

        </>
    );

};
export default CounterApp;