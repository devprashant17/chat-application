import { Dot,Ellipsis,Paperclip,Send} from 'lucide-react';
import Incomingmsg from './components/incomingmsg';
import Outgoingmsg from './components/outgoingmsg';
import { useEffect,useRef,useState   } from 'react';

export default function App(){
  const wsRef = useRef<WebSocket | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  
  const [userCount,setUserCount] = useState(1);
  const [messages, setMessages] = useState<{ text: string; sent: boolean }[]>(() => {
  try {
    return JSON.parse(sessionStorage.getItem("chat") ?? "[]");
  } catch {
    return [];
  }
});
  
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);

  useEffect(() => {
  sessionStorage.setItem("chat", JSON.stringify(messages));
  }, [messages]);

useEffect(() => {
  const ws = new WebSocket("ws://localhost:8080");
  wsRef.current = ws;

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.count !== undefined) {
      setUserCount(data.count);
    } else {
      setMessages((prev) => [...prev, { text: data.text, sent: false }]);
    }
  };
  ws.onerror = () => console.log("Connection error");
  ws.onclose = () => console.log("Disconnected");

  return () => ws.close();
}, []);

  function resizeTextarea() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }

  function sendMessage(){
    const ws = wsRef.current;
    const text = textareaRef.current?.value.trim();

    if (!text || ws?.readyState !== WebSocket.OPEN) return;

    ws.send(JSON.stringify({ text }));
    setMessages((prev) => [...prev, { text, sent: true }]);
    textareaRef.current!.value = "";
    resizeTextarea();
  }

  return <div className="flex justify-center mt-20 ">
    <div className="h-[80vh] w-[35vw] grid grid-rows-[auto_1fr_auto] [scrollbar-color:#475569_#131618] [scrollbar-width:thin]">
      <div className="bg-[#22282B] text-slate-100 rounded-t-3xl p-4 pr-7 pl-7 border border-slate-500 border-b-0">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="h-12 w-12 mr-2 bg-[#243B32] rounded-xl flex justify-center items-center cursor-pointer">#</div>
            <div>
              <div className="ml-3 font-bold cursor-pointer">Studio Chat</div>
              <div className="text-[14px] text-slate-300 flex cursor-pointer"><Dot className='text-slate-100 '/>{userCount} members online </div>
            </div>
          </div>
          <div className="h-9 w-9 border border-slate-500 rounded-xl flex justify-center items-center cursor-pointer"><Ellipsis className='text-slate-300'/></div>
        </div>
      </div>
      <div className="bg-[#131618] text-slate-100 border border-slate-500 overflow-y-auto min-h-0">
        <div className='ml-8 mr-8'>
          {messages.map((m, i) =>
          m.sent
            ? <Outgoingmsg key={i} msg={m.text} />
            : <Incomingmsg key={i} msg={m.text} />
        )}
        </div>
        <div className='mb-2' />
        <div  ref={bottomRef}></div>
      </div>
      <div className="bg-[#131618] text-slate-100 rounded-b-3xl p-4 pr-7 pl-7 border  border-slate-500 border-t-0 ">
        <div className='min-h-14 py-2 bg-[#22282B] flex justify-between items-center border border-slate-500  rounded-xl'>
          <Paperclip className='w-6 h-6 ml-4 mr-4 shrink-0 cursor-pointer' />
          <textarea ref={textareaRef} rows={1} onInput={resizeTextarea} onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault(); // stops Enter from adding a new line
                sendMessage();
              }
            }} placeholder='Enter message...' className='flex-1 min-w-0 my-1 py-1 leading-6 max-h-32 overflow-y-auto resize-none bg-transparent outline-none [scrollbar-color:#475569_#131618] [scrollbar-width:thin]' /> 
          <div onClick={sendMessage} className='w-14 h-10 mr-4 ml-4 flex justify-center items-center cursor-pointer bg-[#B7F0D0] text-[#243B32] rounded-xl'> <Send className='w-6 h-6' /></div>
        </div>
        <div className=' flex flex-col items-end mt-1'>
            <div className='text-slate-400 text-[12px]'><b className='text-slate-200'>Enter</b> to send  |  <b className='text-slate-200'>Shift + Enter </b> for a new line</div>
        </div>
        
      </div>
    </div>
  </div>
}