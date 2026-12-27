//@ts-ignore
export default function Incomingmsg(props){
    return <div>
        <div className="whitespace-pre-wrap bg-[#22282B] p-3 pr-4 pl-4 mt-2 rounded-2xl rounded-bl-sm inline-block">
            <div className=" max-w-[22vw]">
                {props.msg}
            </div>
        </div>
    </div>
}