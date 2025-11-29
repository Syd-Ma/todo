"use client";

import "./globals.css";
import React, { useState } from "react";
import {Task} from "next/dist/client/components/router-reducer/ppr-navigations";

export default function app() {

    const [tasks, setTasks] = useState<string[]>([]);
    const [userInput, setUserInput] = useState<string>("");
    const [quantity, setQuantity] = useState<number>(0);

    function addTask() {
        setTasks((prevTasks: string[] | null) => [
            ...(prevTasks || []),
        userInput
    ]);
setUserInput("");
setQuantity(prevQuantity => prevQuantity + 1);
}

    const clearTasks = () => {
        setUserInput("");
        setQuantity(0);
        setTasks([]);
    }

    return (
        <div className="page">

            <div className={"mainContainer"}>
                <div className={"h"}>Your tasks {quantity}</div>
                <div className={"addTask"}>
                    <div className={"taskAndClear"}>
                        <div className={"tasks"}>
                            <input className={"input"} type={"text"} value={userInput}
                                   onChange={(e) => setUserInput(e.target.value)} placeholder={"input your task"}
                                   type="text"/>

                            <button className={"addTaskBut"} onClick={addTask}>+</button>
                            <div className={"task"}>
                                {tasks?.map((task) => (
                                    <div className={"task1"}>{task}</div>
                                ))}
                            </div>
                        </div>
                        <button onClick={clearTasks} className={"clearButton"}>Clear</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
