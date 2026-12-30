import { WebSocket } from "ws";
import type CarState from "./interface/CarState";
import ExtractMessageIntext from "./messages/ExtractMessageIntent";
import { selectParsingFactory } from "./messages/parseMessage/selectParsingFactory";
import type { ParseMessageAbstract } from "./messages/parseMessage/parseMessage";

export default 
class ClientConnection 
{
    private ConnectionToServer !: WebSocket;

    PlayersAndCarStates : Map<number, CarState> = 
    new Map<number, CarState>(); 

    connect( p_s_URL : string )
    {
        this.ConnectionToServer = new WebSocket(p_s_URL);
        this.ConnectionToServer.on("message", (message) => 
                                    {this.handleServerMessage(String(message))})
        this.ConnectionToServer.on(
            "close", () => console.log("disconnected")
        )
    }

    handleServerMessage( p_s_Message : string)
    {   
        const MessageIntent = ExtractMessageIntext(p_s_Message);

        // message after the INTENT
        const ClippedMessage : string =
        p_s_Message.substring(
            p_s_Message.indexOf(" "), 
            p_s_Message.length
        );

        const MessageParser : ParseMessageAbstract | undefined = 
        selectParsingFactory(MessageIntent);

        if(MessageParser != undefined)
        {
            this.PlayersAndCarStates =
            MessageParser.ParseMessageToObject(ClippedMessage);

        }
    }  

}