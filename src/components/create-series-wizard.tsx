"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Wand2, Music, Mic, Image as ImageIcon, Calendar, Type } from "lucide-react";

// Mock data options
const TOPICS = ["History", "True Crime", "Science", "Technology", "Space", "Nature", "Business", "Motivation"];
const STYLES = [
    { id: "cinematic", name: "Cinematic", description: "High quality, movie-like visuals" },
    { id: "anime", name: "Anime", description: "Japanese animation style" },
    { id: "cyberpunk", name: "Cyberpunk", description: "Futuristic, neon aesthetic" },
    { id: "pixel", name: "Pixel Art", description: "Retro 8-bit game style" },
];
const VOICES = ["Alloy", "Echo", "Fable", "Onyx", "Nova", "Shimmer"];
const MUSIC = ["Epic", "Chill", "Upbeat", "Dark", "Corporate"];

import { createSeriesAction } from "@/app/actions";
import { useRouter } from "next/navigation";

export function CreateSeriesWizard() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const [formData, setFormData] = useState({
        topic: "",
        customTopic: "",
        voice: "",
        music: "",
        style: "",
        captionStyle: "default",
        schedule: "daily",
    });

    const nextStep = () => setStep((prev) => Math.min(prev + 1, 6));
    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

    const updateData = (key: string, value: any) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleCreate = async () => {
        setLoading(true);

        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => data.append(key, value));

        const result = await createSeriesAction(null, data);

        setLoading(false);

        if (result.error) {
            console.error(result.error);
            alert("Failed to create series: " + result.error);
        } else {
            router.push("/dashboard");
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Select a Topic</Label>
                            <Select onValueChange={(val) => updateData("topic", val)} value={formData.topic}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Choose a niche..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {TOPICS.map((t) => (
                                        <SelectItem key={t} value={t}>{t}</SelectItem>
                                    ))}
                                    <SelectItem value="custom">Custom...</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        {formData.topic === "custom" && (
                            <div className="space-y-2">
                                <Label>Enter Custom Topic</Label>
                                <Input
                                    placeholder="e.g. History of Coffee"
                                    value={formData.customTopic}
                                    onChange={(e) => updateData("customTopic", e.target.value)}
                                />
                            </div>
                        )}
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-4">
                        <Label>Voice Profile</Label>
                        <RadioGroup onValueChange={(val) => updateData("voice", val)} value={formData.voice} className="grid grid-cols-2 gap-4">
                            {VOICES.map((v) => (
                                <div key={v}>
                                    <RadioGroupItem value={v} id={v} className="peer sr-only" />
                                    <Label
                                        htmlFor={v}
                                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                    >
                                        <Mic className="mb-3 h-6 w-6" />
                                        {v}
                                    </Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </div>
                );
            case 3:
                return (
                    <div className="space-y-4">
                        <Label>Background Music</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {MUSIC.map((m) => (
                                <div
                                    key={m}
                                    className={`cursor-pointer p-4 border rounded-lg flex flex-col items-center ${formData.music === m ? 'border-primary bg-primary/10' : 'border-border'}`}
                                    onClick={() => updateData("music", m)}
                                >
                                    <Music className="mb-2 h-6 w-6" />
                                    <span className="text-sm font-medium">{m}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="space-y-4">
                        <Label>Visual Style</Label>
                        <div className="grid grid-cols-2 gap-4">
                            {STYLES.map((s) => (
                                <div
                                    key={s.id}
                                    className={`cursor-pointer p-4 border rounded-lg flex flex-col items-center text-center ${formData.style === s.id ? 'border-primary bg-primary/10' : 'border-border'}`}
                                    onClick={() => updateData("style", s.id)}
                                >
                                    <ImageIcon className="mb-2 h-6 w-6" />
                                    <span className="font-bold">{s.name}</span>
                                    <span className="text-xs text-muted-foreground">{s.description}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 5:
                return (
                    <div className="space-y-4">
                        <Label>Caption Style</Label>
                        <Select onValueChange={(val) => updateData("captionStyle", val)} value={formData.captionStyle}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select caption style" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="default">Default (White/Black)</SelectItem>
                                <SelectItem value="yellow">Highlight Yellow</SelectItem>
                                <SelectItem value="karaoke">Karaoke Animation</SelectItem>
                            </SelectContent>
                        </Select>
                        <div className="p-4 bg-black rounded-lg text-center">
                            <p className={`text-lg font-bold ${formData.captionStyle === 'yellow' ? 'text-yellow-400' : 'text-white'}`}>
                                This is how your captions will look.
                            </p>
                        </div>
                    </div>
                );
            case 6:
                return (
                    <div className="space-y-4">
                        <Label>Schedule Frequency</Label>
                        <Select onValueChange={(val) => updateData("schedule", val)} value={formData.schedule}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select frequency" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="daily">Daily</SelectItem>
                                <SelectItem value="weekly">Weekly</SelectItem>
                                <SelectItem value="monthly">Monthly</SelectItem>
                                <SelectItem value="manual">Manual (One-off)</SelectItem>
                            </SelectContent>
                        </Select>
                        <div className="mt-4 p-4 border rounded-lg bg-muted/50 text-sm text-muted-foreground">
                            <p>Your series will start generating immediately upon completion.</p>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Create New Series - Step {step} of 6</CardTitle>
                <CardDescription>Configure your autonomous video series.</CardDescription>
            </CardHeader>
            <CardContent className="min-h-[300px]">
                {renderStep()}
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={prevStep} disabled={step === 1}>
                    Back
                </Button>
                {step < 6 ? (
                    <Button onClick={nextStep}>Next</Button>
                ) : (
                    <Button
                        className="bg-green-600 hover:bg-green-700"
                        onClick={handleCreate}
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Series"}
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}
