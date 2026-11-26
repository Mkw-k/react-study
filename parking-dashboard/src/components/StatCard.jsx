import { Card, Statistic } from 'antd';

function StatCard({ title, value, color }) {
    return (
        <Card>
            <Statistic
                title={title}
                value={value}
                valueStyle={{ color: color }}
            />
        </Card>
    );
}

export default StatCard;