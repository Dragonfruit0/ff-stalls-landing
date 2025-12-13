import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { SECTORS_DATA, ATTENDEE_DATA } from '../constants';


const Demographics: React.FC = () => {

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name } : any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 1.2;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
        {`${name} (${(percent * 100).toFixed(0)}%)`}
      </text>
    );
  };

  return (
    <section id="demographics" className="bg-brand-black py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-serif text-5xl md:text-7xl mb-2 text-white">Who Attends</h2>
          <h2 className="font-serif text-5xl md:text-7xl text-brand-yellow italic">Founders' Fest?</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Attendee Breakdown Pie Chart */}
          <div className="w-full" style={{height: '500px'}}>
            <h3 className="font-serif text-3xl text-center mb-8">Attendee Breakdown</h3>
            <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                <Pie 
                    data={ATTENDEE_DATA}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={150}
                    labelLine={false}
                    label={renderCustomizedLabel}
                >
                    {ATTENDEE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#222', border: '1px solid #444'}} 
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: any, name: any) => [`${value}%`, name]}
                />
                </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Sector Breakdown Pie Chart */}
          <div className="w-full" style={{height: '500px'}}>
            <h3 className="font-serif text-3xl text-center mb-8">Stall Sector Diversity</h3>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                <Pie 
                    data={SECTORS_DATA}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={150}
                    labelLine={false}
                    label={renderCustomizedLabel}
                >
                    {SECTORS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#222', border: '1px solid #444'}} 
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: any, name: any) => [`${value}%`, name]}
                />
                </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Demographics;