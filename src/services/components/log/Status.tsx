import { FunctionComponent } from "react"
import Log from "../../types/Log"
import LogDaySummary from "../../types/LogDaySummary"

interface ServiceLogProps {
    item: LogDaySummary,
    show: boolean
}

const StatusView: FunctionComponent<ServiceLogProps> = ({ item, show }) => {
    return (
        <>
            {
                show &&
                <div className="absolute card mt-10 pl-5 pr-5">
                    <p>Fecha: {item.date}</p>
                    <p>Estado: {({operational:'funcionó',outage:'caído',partial_outage:'falla parcial',unknown:'sin datos'} as any)[item.status] || item.status}</p>
                </div>
            }
        </>
    )
}

export default StatusView;