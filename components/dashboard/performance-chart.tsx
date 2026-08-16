"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Point = {
    semester: string;
    gpa: number;
    attendance: number;
};

export function PerformanceChart({ data }: { data: Point[] }) {
    return (
        <div className="card p-5 h-[300px]">
            <h3 className="text-base font-semibold text-on-surface">Performance Trajectory</h3>
            <div className="mt-4 h-[230px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="gpa" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.35} />
                                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.02} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="4 4" stroke="#c7c4d8" opacity={0.4} />
                        <XAxis dataKey="semester" stroke="#777587" fontSize={12} />
                        <YAxis stroke="#777587" fontSize={12} />
                        <Tooltip />
                        <Area type="monotone" dataKey="gpa" stroke="#3525cd" fill="url(#gpa)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
