import { Dot,Ellipsis,Paperclip,Send} from 'lucide-react';
import Incomingmsg from './components/incomingmsg';
import Outgoingmsg from './components/outgoingmsg';

export default function App(){
  return <div className="flex justify-center mt-20 ">
    <div className="h-[80vh] w-[35vw] grid grid-rows-[1fr_7fr] ">
      <div className="bg-[#22282B] text-slate-100 rounded-t-3xl p-4 pr-7 pl-7 border border-slate-500 border-b-0">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="h-12 w-12 mr-2 bg-[#243B32] rounded-xl flex justify-center items-center cursor-pointer">#</div>
            <div>
              <div className="ml-3 font-bold cursor-pointer">Studio Chat</div>
              <div className="text-[14px] text-slate-300 flex cursor-pointer"><Dot className='text-slate-100 '/> 3 members online </div>
            </div>
          </div>
          <div className="h-9 w-9 border border-slate-500 rounded-xl flex justify-center items-center cursor-pointer"><Ellipsis className='text-slate-300'/></div>
        </div>
      </div>
      <div className="bg-[#131618] text-slate-100 border border-slate-500">
        <div className='ml-8 mr-8'>
          <Incomingmsg msg="HI" />
          <Incomingmsg msg="How are you?"/>
          <Incomingmsg msg="Yesterday, I was wondering why I was a bit upset. It could be because there is noone I can share my sorrow with."/>
          
          <Outgoingmsg msg="Prajwal Chor"/>
          <Outgoingmsg msg="Yesterday, I was wondering why I was a bit upset. It could be because there is noone I can share my sorrow with." />
        </div>
      </div>
      <div className="bg-[#131618] text-slate-100 rounded-b-3xl p-4 pr-7 pl-7 border  border-slate-500 border-t-0 ">
        <div className='h-14 bg-[#22282B] flex justify-between items-center border border-slate-500  rounded-xl'>
          <Paperclip className='w-6 h-6 ml-4 mr-4 cursor-pointer' />
          <input type="text" placeholder='Enter message...' className='w-[100%] h-8 bg-[#22282B] outline-none' /> 
          <div className='w-14 h-10 mr-4 ml-4 flex justify-center items-center cursor-pointer bg-[#B7F0D0] text-[#243B32] rounded-xl'> <Send className='w-6 h-6' /></div>
        </div>
        <div className=' flex flex-col items-end mt-1'>
            <div className='text-slate-400 text-[12px]'><b className='text-slate-200'>Enter</b> to send  |  <b className='text-slate-200'>Shift + Enter </b> for a new line</div>
        </div>
        
      </div>
    </div>
  </div>
}