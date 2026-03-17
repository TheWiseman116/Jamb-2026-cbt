import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calculator } from "lucide-react";
import { cn } from "../lib/utils";

export function CalculatorWidget() {
  const [open, setOpen] = useState(false);
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState<string | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes(".")) setDisplay(display + ".");
  };

  const handleOperator = (nextOp: string) => {
    const current = parseFloat(display);

    if (prev !== null && op && !waitingForOperand) {
      const result = calculate(parseFloat(prev), current, op);
      const resultStr = String(parseFloat(result.toFixed(10)));
      setDisplay(resultStr);
      setPrev(resultStr);
    } else {
      setPrev(display);
    }
    setOp(nextOp);
    setWaitingForOperand(true);
  };

  const calculate = (a: number, b: number, operator: string): number => {
    switch (operator) {
      case "+": return a + b;
      case "-": return a - b;
      case "×": return a * b;
      case "÷": return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (!op || prev === null) return;
    const current = parseFloat(display);
    const result = calculate(parseFloat(prev), current, op);
    const resultStr = String(parseFloat(result.toFixed(10)));
    setDisplay(resultStr);
    setPrev(null);
    setOp(null);
    setWaitingForOperand(true);
  };

  const clear = () => {
    setDisplay("0");
    setPrev(null);
    setOp(null);
    setWaitingForOperand(false);
  };

  const toggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const buttons = [
    { label: "AC", action: () => clear(), style: "bg-muted text-foreground font-semibold" },
    { label: "+/-", action: () => toggleSign(), style: "bg-muted text-foreground font-semibold" },
    { label: "⌫", action: () => setDisplay(display.length > 1 ? display.slice(0, -1) : "0"), style: "bg-muted text-foreground font-semibold" },
    { label: "÷", action: () => handleOperator("÷"), style: "bg-primary text-primary-foreground font-bold" },

    { label: "7", action: () => inputDigit("7"), style: "bg-card text-foreground border border-border" },
    { label: "8", action: () => inputDigit("8"), style: "bg-card text-foreground border border-border" },
    { label: "9", action: () => inputDigit("9"), style: "bg-card text-foreground border border-border" },
    { label: "×", action: () => handleOperator("×"), style: "bg-primary text-primary-foreground font-bold" },

    { label: "4", action: () => inputDigit("4"), style: "bg-card text-foreground border border-border" },
    { label: "5", action: () => inputDigit("5"), style: "bg-card text-foreground border border-border" },
    { label: "6", action: () => inputDigit("6"), style: "bg-card text-foreground border border-border" },
    { label: "-", action: () => handleOperator("-"), style: "bg-primary text-primary-foreground font-bold" },

    { label: "1", action: () => inputDigit("1"), style: "bg-card text-foreground border border-border" },
    { label: "2", action: () => inputDigit("2"), style: "bg-card text-foreground border border-border" },
    { label: "3", action: () => inputDigit("3"), style: "bg-card text-foreground border border-border" },
    { label: "+", action: () => handleOperator("+"), style: "bg-primary text-primary-foreground font-bold" },

    { label: "0", action: () => inputDigit("0"), style: "bg-card text-foreground border border-border col-span-2" },
    { label: ".", action: () => inputDecimal(), style: "bg-card text-foreground border border-border" },
    { label: "=", action: () => handleEquals(), style: "bg-primary text-primary-foreground font-bold" },
  ];

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-24 right-6 z-50 flex items-center justify-center w-12 h-12 bg-card border border-border text-foreground rounded-full shadow-lg hover:scale-110 hover:border-primary transition-all duration-200"
        aria-label="Toggle Calculator"
        title="Calculator"
      >
        <Calculator className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-40 right-6 z-50 w-64 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-muted/50 border-b border-border">
              <span className="font-semibold text-sm flex items-center gap-2">
                <Calculator className="w-4 h-4 text-primary" /> Calculator
              </span>
              <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-3 pt-3 pb-1">
              <div className="text-right rounded-xl bg-muted/40 px-4 py-3 mb-2">
                {op && prev !== null && (
                  <div className="text-xs text-muted-foreground mb-1">{prev} {op}</div>
                )}
                <div className="text-3xl font-mono font-bold text-foreground truncate">
                  {display.length > 12 ? parseFloat(display).toExponential(4) : display}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 p-3">
              {buttons.map((btn, i) => (
                <button
                  key={i}
                  onClick={btn.action}
                  className={cn(
                    "h-12 rounded-xl text-lg font-medium transition-all active:scale-95 hover:opacity-80",
                    btn.style
                  )}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
