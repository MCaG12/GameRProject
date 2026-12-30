export default 
function ExtractMessageIntext(p_s_Message : string) : string
{
    const EndOfIntentIndex : number =
    p_s_Message.indexOf(" ");

    const MessageIntent : string = 
    p_s_Message.substring(0, EndOfIntentIndex);

    return MessageIntent;
}