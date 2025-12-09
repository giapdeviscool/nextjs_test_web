"use client";

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { X, Menu, Play, Settings, Activity } from "lucide-react";

// --- Types ---
type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface ApiEndpoint {
  id: string;
  name: string;
  method: Method;
  path: string;
  description: string;
  status: 'active' | 'maintenance' | 'deprecated';
  lastCalled?: string;
}

// --- Mock Data ---
const MOCK_APIS: ApiEndpoint[] = [
  {
    id: '1',
    name: 'Get All Users',
    method: 'GET',
    path: '/api/users',
    description: 'Lấy danh sách toàn bộ người dùng trong hệ thống.',
    status: 'active',
    lastCalled: '2 mins ago'
  },
  {
    id: '2',
    name: 'Create User',
    method: 'POST',
    path: '/api/users',
    description: 'Tạo mới một người dùng với thông tin chi tiết.',
    status: 'active',
    lastCalled: '1 hour ago'
  },
  {
    id: '3',
    name: 'Update Product',
    method: 'PUT',
    path: '/api/products/:id',
    description: 'Cập nhật thông tin sản phẩm theo ID.',
    status: 'maintenance',
    lastCalled: '2 days ago'
  },
  {
    id: '4',
    name: 'Delete Order',
    method: 'DELETE',
    path: '/api/orders/:id',
    description: 'Xóa đơn hàng khỏi hệ thống (Soft delete).',
    status: 'deprecated',
  },
  {
    id: '5',
    name: 'Create Message',
    method: 'POST',
    path: '/api/messages',
    description: 'Tạo mới một tin nhắn.',
    status: 'active',
    lastCalled: 'Just now'
  },
];

// --- Components ---

const MethodBadge = ({ method }: { method: Method }) => {
  const styleMap = {
    GET: "bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200",
    POST: "bg-green-100 text-green-700 hover:bg-green-100 border-green-200",
    PUT: "bg-orange-100 text-orange-700 hover:bg-orange-100 border-orange-200",
    DELETE: "bg-red-100 text-red-700 hover:bg-red-100 border-red-200",
  };

  return (
    <Badge variant="outline" className={`${styleMap[method]} font-bold`}>
      {method}
    </Badge>
  );
};

const StatusDot = ({ status }: { status: string }) => {
  const colorClass = status === 'active' ? 'bg-green-500' : status === 'maintenance' ? 'bg-amber-500' : 'bg-red-500';
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground capitalize">
      <span className={`w-2 h-2 rounded-full ${colorClass}`}></span>
      {status}
    </div>
  );
};

export default function ApiManagePage() {
  const [selectedApi, setSelectedApi] = useState<ApiEndpoint>(MOCK_APIS[0]);
  const [url, setUrl] = useState(`http://localhost:3000${MOCK_APIS[0].path}`);
  const [requestBody, setRequestBody] = useState<string>('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [status, setStatus] = useState(false);

  const handleTestApi = async () => {
    setIsLoading(true);
    setResponse(null);
    
    try {
      const res = await axios({
        method: selectedApi.method,
        url: url,
        headers: {
          'Content-Type': 'application/json',
        },
        data: requestBody ? JSON.parse(requestBody) : undefined,
      });

      setResponse(JSON.stringify({
        status: res.status,
        statusText: res.statusText,
        data: res.data
      }, null, 2));
    } catch (error: any) {
      const errorData = error.response ? {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data
      } : {
        error: "Network Error",
        message: error.message
      };
      
      setResponse(JSON.stringify(errorData, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-background font-sans overflow-hidden">
      
      {/* Sidebar List */}
      <div 
        className={`
          fixed top-0 bottom-0 left-0 z-50 w-[350px] bg-background border-r 
          flex flex-col transition-transform duration-300 ease-in-out shadow-xl
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="p-5 border-b flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Activity className="w-5 h-5" />
              API Manager
            </h1>
            <p className="text-xs text-muted-foreground mt-1">v1.0.0 • Production</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <ScrollArea className="flex-1 p-3">
          {MOCK_APIS.map((api) => (
            <div
              key={api.id}
              onClick={() => { 
                setSelectedApi(api); 
                setResponse(null);
                setUrl(`http://localhost:3000${api.path}`);
                // Set default body for Create Message
                if (api.path === '/api/messages' && api.method === 'POST') {
                  setRequestBody(JSON.stringify({
                    title: "Hello World",
                    description: "This is a test message"
                  }, null, 2));
                } else {
                  setRequestBody('');
                }
              }}
              className={`
                p-3 mb-2 rounded-lg cursor-pointer border transition-all
                ${selectedApi.id === api.id 
                  ? 'bg-accent border-border' 
                  : 'bg-transparent border-transparent hover:bg-accent/50'}
              `}
            >
              <div className="flex justify-between items-center mb-2">
                <MethodBadge method={api.method} />
                {api.lastCalled && <span className="text-[10px] text-muted-foreground">{api.lastCalled}</span>}
              </div>
              {/* <div className="font-semibold text-sm text-foreground mb-1">{api.name}</div>
              <div className="text-xs text-muted-foreground font-mono truncate">{api.path}</div> */}
            </div>
          ))}
        </ScrollArea>
      </div>

      {/* Main Content */}
      <div 
        className={`
          flex-1 flex flex-col overflow-hidden transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'ml-[350px]' : 'ml-0'}
        `}
      >
        
        {/* Header */}
        <div className="px-8 py-5 bg-background border-b flex justify-between items-center">
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <Button variant="outline" size="icon" onClick={() => setIsSidebarOpen(true)}>
                <Menu className="w-5 h-5" />
              </Button>
            )}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-foreground">{selectedApi.name}</h2>
                <StatusDot status={selectedApi.status} />
              </div>
              <p className="text-sm text-muted-foreground">{selectedApi.description}</p>
            </div>
          </div>
          <div>
            <Button variant="outline" size="sm" className="gap-2">
              <Settings className="w-4 h-4" />
              Edit Spec
            </Button>
          </div>
        </div>

        {/* Workspace */}
        <div className="flex-1 p-8 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50">
          
          {/* Request Bar */}
          <div className="flex gap-3 mb-6">
            <div className="flex flex-1 bg-background border rounded-md overflow-hidden shadow-sm">
              <div className="px-4 py-2 bg-muted border-r flex items-center font-semibold text-sm text-muted-foreground min-w-[80px] justify-center">
                {selectedApi.method}
              </div>
              <Input 
                type="text" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 border-none shadow-none focus-visible:ring-0 font-mono text-sm h-auto py-3"
              />
            </div>
            <Button 
              onClick={handleTestApi}
              disabled={isLoading}
              className="px-6 font-semibold shadow-sm"
            >
              {isLoading ? (
                "Sending..."
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2 fill-current" />
                  Send Request
                </>
              )}
            </Button>
          </div>

          {/* Request Body Input (Only for POST/PUT) */}
          {(selectedApi.method === 'POST' || selectedApi.method === 'PUT') && (
            <div className="mb-6">
              <div className="text-sm font-semibold mb-2 text-muted-foreground">Request Body (JSON)</div>
              <Textarea 
                value={requestBody}
                onChange={(e) => setRequestBody(e.target.value)}
                placeholder='{ "key": "value" }'
                className="font-mono text-sm min-h-[150px] bg-background"
              />
            </div>
          )}

          {/* Response Area */}
          <Card className="overflow-hidden shadow-md border-slate-200 dark:border-slate-800">
            <div className="px-4 py-3 bg-muted/50 border-b flex justify-between items-center">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Response Body</span>
              {response && <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">{JSON.parse(response)?.status}</Badge>}
            </div>
            <div className="bg-[#0f172a] min-h-[400px] relative group">
              {response ? (
                <ScrollArea className="h-[400px] w-full">
                  <pre className="p-5 text-slate-300 font-mono text-sm leading-relaxed">
                    {response}
                  </pre>
                </ScrollArea>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-3">
                  <Activity className="w-10 h-10 opacity-20" />
                  <span className="text-sm">Click "Send Request" to test this endpoint</span>
                </div>
              )}
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
