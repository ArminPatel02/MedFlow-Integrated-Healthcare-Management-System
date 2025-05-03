
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Pen, FileDown, RefreshCw, FileText } from "lucide-react";

const HandwritingPad = ({ onSave }: { onSave?: (dataUrl: string) => void }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [mode, setMode] = useState<"handwriting" | "structured">("handwriting");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [structuredText, setStructuredText] = useState('');

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    setIsDrawing(true);
    
    if ('touches' in e) {
      // Touch event
      context.beginPath();
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      context.moveTo(
        touch.clientX - rect.left,
        touch.clientY - rect.top
      );
    } else {
      // Mouse event
      context.beginPath();
      context.moveTo(
        e.nativeEvent.offsetX,
        e.nativeEvent.offsetY
      );
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    if ('touches' in e) {
      // Touch event
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      context.lineTo(
        touch.clientX - rect.left,
        touch.clientY - rect.top
      );
    } else {
      // Mouse event
      context.lineTo(
        e.nativeEvent.offsetX,
        e.nativeEvent.offsetY
      );
    }
    
    context.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    context.clearRect(0, 0, canvas.width, canvas.height);
  };

  const saveCanvas = () => {
    if (mode === "handwriting") {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const dataUrl = canvas.toDataURL("image/png");
      if (onSave) {
        onSave(dataUrl);
      }
    } else {
      // Process structured text
      if (onSave && structuredText) {
        onSave(structuredText);
      }
    }
  };

  const initializeCanvas = (canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    // Set canvas properties
    context.lineWidth = 2;
    context.lineCap = "round";
    context.strokeStyle = "black";
    
    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Pen className="h-5 w-5 mr-2" />
          Digital Prescription Pad
        </CardTitle>
        <CardDescription>
          Write prescriptions by hand or use structured format
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={mode} onValueChange={(v) => setMode(v as "handwriting" | "structured")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="handwriting">Handwriting</TabsTrigger>
            <TabsTrigger value="structured">Structured</TabsTrigger>
          </TabsList>
          
          <TabsContent value="handwriting" className="mt-6">
            <div className="border rounded-lg overflow-hidden bg-white">
              <canvas 
                ref={(el) => {
                  canvasRef.current = el;
                  initializeCanvas(el);
                }}
                className="touch-none w-full h-72 cursor-crosshair"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseOut={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Use your mouse, touchscreen or stylus to write a prescription
            </p>
          </TabsContent>
          
          <TabsContent value="structured" className="mt-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Medication Name</label>
                <input 
                  type="text" 
                  className="w-full p-2 border rounded"
                  placeholder="e.g., Amoxicillin 500mg"
                  value={structuredText}
                  onChange={(e) => setStructuredText(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Dosage</label>
                  <input type="text" className="w-full p-2 border rounded" placeholder="e.g., 1 tablet" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Frequency</label>
                  <select className="w-full p-2 border rounded">
                    <option>Once daily</option>
                    <option>Twice daily</option>
                    <option>Three times daily</option>
                    <option>Four times daily</option>
                    <option>As needed</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Duration</label>
                <div className="flex gap-2">
                  <input type="number" className="w-1/3 p-2 border rounded" placeholder="e.g., 7" />
                  <select className="w-2/3 p-2 border rounded">
                    <option>Days</option>
                    <option>Weeks</option>
                    <option>Months</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Special Instructions</label>
                <textarea 
                  className="w-full p-2 border rounded min-h-[80px]"
                  placeholder="e.g., Take with food"
                ></textarea>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="justify-between border-t p-4">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={clearCanvas}>
            <RefreshCw className="h-4 w-4 mr-1" /> Clear
          </Button>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={saveCanvas}>
            <FileText className="h-4 w-4 mr-1" /> Save
          </Button>
          <Button variant="outline" size="sm">
            <FileDown className="h-4 w-4 mr-1" /> Download
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default HandwritingPad;
