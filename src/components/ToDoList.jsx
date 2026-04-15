import React from 'react';

const TodoList = () => {
    const initialTasks = [
        { id: 101, text: "Finish React Day 2 Assignment" },
        { id: 102, text: "Practice useState Hook" },
        { id: 103, text: "Review Lists and Keys" },
        { id: 104, text: "Build a mini-project" }
    ];

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto', fontFamily: 'Arial' }}>
            <h2 style={{ textAlign: 'center', color: '#333' }}>My Todo List</h2>

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {initialTasks.map((todo) => (
                    <li
                        key={todo.id}
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '12px',
                            borderBottom: '1px solid #eee',
                            backgroundColor: '#fff'
                        }
                        }
                    >
                        <span>{todo.text}</span>

                        <button onClick={() => alert(`Delete clicked for: ${todo.text}`)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;