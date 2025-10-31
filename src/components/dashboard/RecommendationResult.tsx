import type { CropRecommendationOutput } from '@/ai/flows/crop-recommendation-engine';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Droplets, FlaskConical, ShieldCheck, HandCoins, Bug, CheckCircle } from 'lucide-react';

type RecommendationResultProps = {
    result: CropRecommendationOutput;
};

export default function RecommendationResult({ result }: RecommendationResultProps) {
    return (
        <Card className="shadow-lg animate-in fade-in-50">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardDescription>Our Recommendation</CardDescription>
                        <CardTitle className="font-headline text-3xl text-primary">{result.recommendedCrop}</CardTitle>
                    </div>
                    <Badge variant="secondary" className="bg-accent/50 text-accent-foreground">{result.predictedDisease}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoCard
                        icon={Droplets}
                        title="Water Needed"
                        value={result.waterNeeded}
                        description="Liters per hectare"
                    />
                    <InfoCard
                        icon={FlaskConical}
                        title="Fertilizer"
                        value={result.fertilizerRecommendation}
                        description="Recommended type"
                    />
                </div>
                <TitledInfoSection icon={ShieldCheck} title="Crop Protection Tips" content={result.cropProtectionTips} />
                <TitledInfoSection icon={HandCoins} title="Limited Resources Tips" content={result.limitedResourcesTips} />
                <TitledInfoSection icon={Bug} title="Predicted Disease" content={result.predictedDisease} />
                <TitledInfoSection icon={CheckCircle} title="Disease Prevention Tips" content={result.diseasePreventionTips} />
            </CardContent>
        </Card>
    );
}

function InfoCard({ icon: Icon, title, value, description }: { icon: React.ElementType, title: string, value: string, description: string }) {
    return (
        <Card className="bg-background/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    )
}

function TitledInfoSection({ icon: Icon, title, content }: { icon: React.ElementType, title: string, content: string }) {
    return (
        <div>
            <div className="flex items-center gap-2 mb-2">
                <Icon className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">{title}</h3>
            </div>
            <p className="text-muted-foreground">{content}</p>
        </div>
    )
}
