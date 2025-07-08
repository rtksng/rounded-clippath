"use client";
import React, { useState, useEffect, useRef } from "react";

const PREVIEW_WIDTH = 500;
const PREVIEW_HEIGHT = 500;
const POINT_RADIUS = 6;
const ROUND_RADIUS = 20;
const ARC_STEPS = 16;

interface Point {
  x: number;
  y: number;
}

function subVec(a: Point, b: Point): Point {
  return { x: a.x - b.x, y: a.y - b.y };
}

function addVec(a: Point, b: Point): Point {
  return { x: a.x + b.x, y: a.y + b.y };
}

function normalize(v: Point): Point {
  const length = Math.hypot(v.x, v.y);
  return length === 0 ? { x: 0, y: 0 } : { x: v.x / length, y: v.y / length };
}

function getRoundedPoints(points: Point[], radius: number, arcSteps: number): Point[] {
  const n = points.length;
  if (n < 3) return points;

  const result: Point[] = [];

  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const curr = points[i];
    const next = points[(i + 1) % n];

    const toPrev = subVec(prev, curr);
    const toNext = subVec(next, curr);

    const distToPrev = Math.hypot(toPrev.x, toPrev.y);
    const distToNext = Math.hypot(toNext.x, toNext.y);

    if (distToPrev < 2 || distToNext < 2) {
      result.push(curr);
      continue;
    }

    const dirToPrev = normalize(toPrev);
    const dirToNext = normalize(toNext);

    const dot = Math.max(-1, Math.min(1, dirToPrev.x * dirToNext.x + dirToPrev.y * dirToNext.y));
    const angle = Math.acos(dot);

    if (angle < 0.2) {
      result.push(curr);
      continue;
    }

    const maxRadius = Math.min(radius, distToPrev * 0.5, distToNext * 0.5);
    const sharpnessFactor = Math.max(0.05, Math.sin(angle / 2));
    const effectiveRadius = maxRadius * sharpnessFactor;

    if (effectiveRadius < 1) {
      result.push(curr);
      continue;
    }

    const tangentLength = effectiveRadius / Math.tan(angle / 2);
    const safeTangentLength = Math.min(tangentLength, distToPrev * 0.7, distToNext * 0.7);

    const tangentPoint1 = addVec(curr, {
      x: dirToPrev.x * safeTangentLength,
      y: dirToPrev.y * safeTangentLength,
    });

    const tangentPoint2 = addVec(curr, {
      x: dirToNext.x * safeTangentLength,
      y: dirToNext.y * safeTangentLength,
    });

    const bisector = normalize(addVec(dirToPrev, dirToNext));
    const centerDistance = effectiveRadius / Math.sin(angle / 2);

    const arcCenter = addVec(curr, {
      x: bisector.x * centerDistance,
      y: bisector.y * centerDistance,
    });

    const startAngle = Math.atan2(tangentPoint1.y - arcCenter.y, tangentPoint1.x - arcCenter.x);
    const endAngle = Math.atan2(tangentPoint2.y - arcCenter.y, tangentPoint2.x - arcCenter.x);

    let sweepAngle = endAngle - startAngle;
    if (sweepAngle < -Math.PI) sweepAngle += 2 * Math.PI;
    if (sweepAngle > Math.PI) sweepAngle -= 2 * Math.PI;

    for (let step = 0; step <= arcSteps; step++) {
      const t = step / arcSteps;
      const currentAngle = startAngle + sweepAngle * t;

      const arcPoint = {
        x: arcCenter.x + effectiveRadius * Math.cos(currentAngle),
        y: arcCenter.y + effectiveRadius * Math.sin(currentAngle),
      };

      result.push({
        x: Math.max(0, Math.min(PREVIEW_WIDTH, arcPoint.x)),
        y: Math.max(0, Math.min(PREVIEW_HEIGHT, arcPoint.y)),
      });
    }
  }

  return result;
}

function generateShape(
  shape: string,
  width: number,
  height: number
): Point[] {
  const centerX = PREVIEW_WIDTH / 2;
  const centerY = PREVIEW_HEIGHT / 2;
  let points: Point[] = [];
  
  switch (shape.toLowerCase()) {
    case "triangle":
      for (let i = 0; i < 3; i++) {
        const angle = i * (2 * Math.PI / 3) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    case "square":
    case "rectangle":
      points = [
        { x: centerX - width / 2, y: centerY - height / 2 },
        { x: centerX + width / 2, y: centerY - height / 2 },
        { x: centerX + width / 2, y: centerY + height / 2 },
        { x: centerX - width / 2, y: centerY + height / 2 }
      ];
      break;
      
    case "pentagon":
      for (let i = 0; i < 5; i++) {
        const angle = i * (2 * Math.PI / 5) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    case "hexagon":
      for (let i = 0; i < 6; i++) {
        const angle = i * (2 * Math.PI / 6) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    case "heptagon":
      for (let i = 0; i < 7; i++) {
        const angle = i * (2 * Math.PI / 7) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    case "octagon":
      for (let i = 0; i < 8; i++) {
        const angle = i * (2 * Math.PI / 8) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    case "nonagon":
      for (let i = 0; i < 9; i++) {
        const angle = i * (2 * Math.PI / 9) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    case "decagon":
      for (let i = 0; i < 10; i++) {
        const angle = i * (2 * Math.PI / 10) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    case "hendecagon":
      for (let i = 0; i < 11; i++) {
        const angle = i * (2 * Math.PI / 11) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    case "dodecagon":
      for (let i = 0; i < 12; i++) {
        const angle = i * (2 * Math.PI / 12) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    case "trapezium":
      points = [
        { x: centerX - width * 0.4, y: centerY - height / 2 },
        { x: centerX + width * 0.4, y: centerY - height / 2 },
        { x: centerX + width / 2, y: centerY + height / 2 },
        { x: centerX - width / 2, y: centerY + height / 2 }
      ];
      break;
      
    case "parallelogram":
      const skew = width * 0.3;
      points = [
        { x: centerX - width / 2 + skew, y: centerY - height / 2 },
        { x: centerX + width / 2 + skew, y: centerY - height / 2 },
        { x: centerX + width / 2 - skew, y: centerY + height / 2 },
        { x: centerX - width / 2 - skew, y: centerY + height / 2 }
      ];
      break;
      
    case "rhombus":
      points = [
        { x: centerX, y: centerY - height / 2 },
        { x: centerX + width / 2, y: centerY },
        { x: centerX, y: centerY + height / 2 },
        { x: centerX - width / 2, y: centerY }
      ];
      break;
      
    case "circle":
      const circlePoints = 64;
      for (let i = 0; i < circlePoints; i++) {
        const angle = i * (2 * Math.PI / circlePoints) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
      break;
      
    default:
      for (let i = 0; i < 6; i++) {
        const angle = i * (2 * Math.PI / 6) - Math.PI / 2;
        points.push({
          x: centerX + (width / 2) * Math.cos(angle),
          y: centerY + (height / 2) * Math.sin(angle)
        });
      }
  }
  
  return points;
}

export default function RoundedClipPathTool(): React.ReactElement {
  const [points, setPoints] = useState<Point[]>([]);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const [rounded, setRounded] = useState<boolean>(true);
  const [roundRadius, setRoundRadius] = useState<number>(ROUND_RADIUS);
  const [shape, setShape] = useState<string>("hexagon");
  const [shapeWidth, setShapeWidth] = useState<number>(280);
  const [shapeHeight, setShapeHeight] = useState<number>(220);
  const [bgType, setBgType] = useState<"image" | "color">("image");
  const [bgColor, setBgColor] = useState<string>("#9f8bff");
  const [copied, setCopied] = useState<boolean>(false);
  const [showFullCSS, setShowFullCSS] = useState<boolean>(false);
  const codeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [canvasSize, setCanvasSize] = useState({ width: PREVIEW_WIDTH, height: PREVIEW_HEIGHT });
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setPoints(generateShape(shape, shapeWidth, shapeHeight));
  }, [shape, shapeWidth, shapeHeight]);

  useEffect(() => {
    function updateCanvasSize() {
      if (canvasRef.current) {
        const containerWidth = canvasRef.current.clientWidth;
        const newSize = Math.min(containerWidth, PREVIEW_WIDTH);
        setCanvasSize({ width: newSize, height: newSize });
        setScale(newSize / PREVIEW_WIDTH);
      }
    }

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);
    return () => window.removeEventListener("resize", updateCanvasSize);
  }, []);

  // Handle both mouse and touch events
  useEffect(() => {
    function updatePointPosition(clientX: number, clientY: number) {
      if (draggingIdx === null || !canvasRef.current) return;
      
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (clientX - rect.left) / scale;
      const y = (clientY - rect.top) / scale;

      setPoints((pts) => {
        const newPts = [...pts];
        newPts[draggingIdx!] = {
          x: Math.min(Math.max(0, x), PREVIEW_WIDTH),
          y: Math.min(Math.max(0, y), PREVIEW_HEIGHT),
        };
        return newPts;
      });
    }

    function onMouseMove(e: MouseEvent) {
      updatePointPosition(e.clientX, e.clientY);
    }

    function onTouchMove(e: TouchEvent) {
      if (draggingIdx !== null && e.touches.length > 0) {
        updatePointPosition(e.touches[0].clientX, e.touches[0].clientY);
        e.preventDefault();  // Only prevent when dragging
      }
    }

    function onMouseUp() {
      setDraggingIdx(null);
    }

    function onTouchEnd() {
      setDraggingIdx(null);
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [draggingIdx, scale]);

  const polygonPoints = rounded
    ? getRoundedPoints(points, roundRadius, ARC_STEPS)
    : points;

  const percentagePoints = polygonPoints.map(p => ({
    x: (p.x / PREVIEW_WIDTH) * 100,
    y: (p.y / PREVIEW_HEIGHT) * 100
  }));
  
  const clipPathStr = `polygon(${percentagePoints
    .map((p) => `${p.x}% ${p.y}%`)
    .join(", ")})`;
    
  const truncatedClipPathStr = clipPathStr.length > 120 
    ? `${clipPathStr.substring(0, 120)}...` 
    : clipPathStr;
    
  const copyToClipboard = () => {
    if (codeRef.current) {
      const text = `clip-path: ${clipPathStr};`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  const resetShape = () => {
    setPoints(generateShape(shape, shapeWidth, shapeHeight));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6 md:mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            Advanced Clip-Path Editor
          </h1>
          <p className="text-gray-600 mt-2 max-w-3xl mx-auto text-sm sm:text-base">
          Create & customize polygons with rounded corners. Choose shapes, set size, and drag points to edit.
          </p>
          <div className="bg-indigo-100 text-indigo-700 rounded-lg py-2 px-4 mt-4 inline-block text-sm">
            <span className="font-medium">Mobile Tip:</span> Touch and drag points to edit shape
          </div>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shape Type</label>
              <select
                value={shape}
                onChange={(e) => setShape(e.target.value)}
                className="w-full rounded-lg border cursor-pointer border-gray-300 bg-white py-2 px-3 text-gray-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm sm:text-base"
              >
                <option value="triangle">Triangle</option>
                <option value="square">Square</option>
                <option value="rectangle">Rectangle</option>
                <option value="pentagon">Pentagon</option>
                <option value="hexagon">Hexagon</option>
                <option value="heptagon">Heptagon</option>
                <option value="octagon">Octagon</option>
                <option value="nonagon">Nonagon</option>
                <option value="decagon">Decagon</option>
                <option value="hendecagon">Hendecagon</option>
                <option value="dodecagon">Dodecagon</option>
                <option value="trapezium">Trapezium</option>
                <option value="parallelogram">Parallelogram</option>
                <option value="rhombus">Rhombus</option>
                <option value="circle">Circle</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shape Dimensions</label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Width: {shapeWidth}px</label>
                  <input
                    type="range"
                    min="50"
                    max="500"
                    value={shapeWidth}
                    onChange={(e) => setShapeWidth(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Height: {shapeHeight}px</label>
                  <input
                    type="range"
                    min="50"
                    max="500"
                    value={shapeHeight}
                    onChange={(e) => setShapeHeight(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Corner Settings</label>
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    id="rounded-toggle"
                    type="checkbox"
                    checked={rounded}
                    onChange={() => setRounded((v) => !v)}
                    className="h-4 w-4 cursor-pointer text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                  />
                  <label htmlFor="rounded-toggle" className="ml-2 text-sm text-gray-700">
                    Rounded Corners
                  </label>
                </div>
                
                {rounded && (
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Radius: {roundRadius}px</label>
                    <input
                      type="range"
                      min="5"
                      max="100"
                      value={roundRadius}
                      onChange={(e) => setRoundRadius(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>
                )}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Preview Background</label>
              <div className="flex space-x-3 sm:space-x-4 mb-3">
                <button
                  onClick={() => setBgType("image")}
                  className={`px-3 sm:px-4 py-2 cursor-pointer rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    bgType === "image"
                      ? "bg-indigo-100 text-indigo-700 border border-indigo-300"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Image
                </button>
                <button
                  onClick={() => setBgType("color")}
                  className={`px-3 sm:px-4 py-2 cursor-pointer rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    bgType === "color"
                      ? "bg-indigo-100 text-indigo-700 border border-indigo-300"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Solid Color
                </button>
              </div>
              
              {bgType === "color" && (
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="h-7 w-7 sm:h-8 sm:w-8 rounded border border-gray-300 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="flex-1 rounded-lg border border-gray-300 bg-white py-1 px-2 sm:px-3 text-gray-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                  />
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3 sm:gap-4 mt-4 sm:mt-6">
            <button
              onClick={resetShape}
              className="flex items-center cursor-pointer gap-2 bg-white border border-gray-300 rounded-lg py-1.5 sm:py-2 px-3 sm:px-4 text-gray-700 hover:bg-gray-50 transition-colors shadow-sm text-xs sm:text-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
              </svg>
              Reset Shape
            </button>
            
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 cursor-pointer bg-indigo-600 rounded-lg py-1.5 sm:py-2 px-3 sm:px-4 text-white hover:bg-indigo-700 transition-colors shadow-sm text-xs sm:text-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
              </svg>
              {copied ? "Copied!" : "Copy CSS"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Editable Canvas</h2>
            <div 
              ref={canvasRef}
              className="border border-gray-200 rounded-lg overflow-hidden flex justify-center items-center bg-gray-50 aspect-square w-full max-w-full"
            >
              <svg
                width={canvasSize.width}
                height={canvasSize.height}
                viewBox={`0 0 ${PREVIEW_WIDTH} ${PREVIEW_HEIGHT}`}
                className="bg-white"
              >
                <polygon
                  points={polygonPoints.map((p) => `${p.x},${p.y}`).join(" ")}
                  fill="#9f8bff88"
                  stroke="#5b4de0"
                  strokeWidth={2}
                />
                {points.map((p, i) => (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={POINT_RADIUS}
                    fill="#fff"
                    stroke="#5b4de0"
                    strokeWidth={2}
                    style={{ cursor: "pointer" }}
                    onMouseDown={() => setDraggingIdx(i)}
                    onTouchStart={(e) => {
                      e.preventDefault();
                      setDraggingIdx(i);
                    }}
                  />
                ))}
              </svg>
            </div>
            <div className="mt-2 text-xs text-gray-500 text-center">
              Touch and drag points to edit shape
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Preview</h2>
            <div className="border border-gray-200 rounded-lg overflow-hidden flex justify-center items-center bg-gray-50 aspect-square w-full max-w-full">
              <div
                className="w-full h-full"
                style={{
                  background: bgType === "color" 
                    ? bgColor 
                    : "url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80)",
                  backgroundSize: "cover",
                  clipPath: clipPathStr,
                  WebkitClipPath: clipPathStr,
                }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
          <div className="flex justify-between items-center mb-3 sm:mb-4">
            <h2 className="text-base sm:text-lg font-semibold text-gray-800">Generated CSS</h2>
            <div className="text-xs sm:text-sm text-gray-500">
              {points.length} points | {rounded ? "Rounded" : "Sharp"} corners
            </div>
          </div>
          
          <div className="relative">
            <div
              ref={codeRef}
              className="bg-gray-900 text-gray-100 p-3 sm:p-4 rounded-lg font-mono text-xs sm:text-sm overflow-x-auto"
            >
              {showFullCSS ? `clip-path: ${clipPathStr};` : `clip-path: ${truncatedClipPathStr};`}
            </div>
            
            <div className="flex justify-between mt-2 sm:mt-3">
              <button
                onClick={() => setShowFullCSS(!showFullCSS)}
                className="text-indigo-600 hover:text-indigo-800 cursor-pointer text-xs sm:text-sm flex items-center"
              >
                {showFullCSS ? (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                    Show Less
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Show Full CSS
                  </>
                )}
              </button>
              
              
              <button
                onClick={copyToClipboard}
                className="bg-gray-800 hover:bg-gray-700 cursor-pointer text-white rounded-md py-1 px-2 sm:px-3 text-xs sm:text-sm flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                  <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                </svg>
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        </div>
        
        <footer className="mt-6 sm:mt-8 text-center text-gray-500 text-xs sm:text-sm">
          <p>Drag the points on the canvas to customize the shape. Use the controls to adjust dimensions and corner rounding.</p>
          <p className="mt-1 sm:mt-2">© {new Date().getFullYear()} Clip-Path Editor. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}