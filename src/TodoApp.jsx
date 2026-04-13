import { useState } from 'react';

const TodoApp = () => {
    const [task, setTask] = useState('');
    const [allTasks, setAllTasks] = useState([]);

    const onAdd = () => {
        if (!task.trim()) return;

        const newTask = {
            id: Date.now(),
            name: task,
            status: false
        };

        setAllTasks((prev) => [...prev, newTask]);
        setTask('');
    };

    const handleTask = (e) => {
        setTask(e.target.value);
    };

    const onDelete = (id) => {
        setAllTasks((prev) => prev.filter((t) => t.id !== id));
    };

    const changeStatus = (id) => {
        const updatedTask = allTasks.map((t) => {
            if (t.id === id) {
                return { ...t, status: !t.status };
            }
            return t;
        });

        setAllTasks(updatedTask);
    };

    return (
        <div className='app'>
            <div className='container'>
                <h1>Todo App</h1>

                <div className='input-box'>
                    <input
                        type='text'
                        value={task}
                        onChange={handleTask}
                        placeholder='Add new task'
                    />
                    <button onClick={onAdd}>+</button>
                </div>

                <div>
                    {allTasks.map((task) => (
                        <div key={task.id} className='task'>
                            <div className='task-left'>
                                <input
                                    type='checkbox'
                                    checked={task.status}
                                    onChange={() => changeStatus(task.id)}
                                />
                                <span className={task.status ? "completed" : ""}>
                                    {task.name}
                                </span>
                            </div>

                            <button onClick={() => onDelete(task.id)}>x</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TodoApp;