import { Link2, QrCode, ImageIcon, Globe, Sparkles, ArrowRight, BarChart3, MousePointerClick, Users, TrendingUp, Eye, Target } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

function Dashboard() {
  const statsCards = [
    {
      icon: Link2,
      label: 'Links',
      count: '0 / 10',
      timeframe: '( This month )',
      buttonText: 'My links',
      buttonColor: 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
      iconBg: 'bg-purple-50 dark:bg-purple-950/30',
      iconColor: 'text-purple-600'
    },
    {
      icon: QrCode,
      label: 'QR codes',
      count: '0 / 3',
      timeframe: '( This month )',
      buttonText: 'My QRs',
      buttonColor: 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700',
      iconBg: 'bg-cyan-50 dark:bg-cyan-950/30',
      iconColor: 'text-cyan-600'
    },
    {
      icon: ImageIcon,
      label: 'Gallery',
      count: '0 / 1',
      timeframe: '( This month )',
      buttonText: 'My gallery',
      buttonColor: 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      iconBg: 'bg-blue-50 dark:bg-blue-950/30',
      iconColor: 'text-blue-600'
    },
    {
      icon: Globe,
      label: 'Domains',
      count: '0 / 0',
      timeframe: '( One time )',
      buttonText: 'My domains',
      buttonColor: 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',
      iconBg: 'bg-red-50 dark:bg-red-950/30',
      iconColor: 'text-red-600'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Welcome Section - RESPONSIVE */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Welcome, Manish!</h1>
        </div>
        <Badge 
          variant="outline" 
          className="border-cyan-500/50 text-cyan-600 bg-cyan-500/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium whitespace-nowrap"
        >
          <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
          Available AI credits : 30
        </Badge>
      </div>

      {/* Stats Cards Grid - RESPONSIVE */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
        {statsCards.map((stat, index) => (
          <Card key={index} className="p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="space-y-3">
              <div className={`w-10 h-10 rounded-lg ${stat.iconBg} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-0.5">{stat.label}</p>
                <p className="text-2xl font-bold mb-0.5">{stat.count}</p>
                <p className="text-[10px] text-muted-foreground italic">{stat.timeframe}</p>
              </div>

              <Button 
                className={`w-full ${stat.buttonColor} text-white shadow-md hover:shadow-lg transition-all duration-200 text-xs h-8`}
              >
                {stat.buttonText}
                <ArrowRight className="w-3 h-3 ml-1.5" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Hero Section - RESPONSIVE */}
      <div className="text-center mb-8 sm:mb-12 max-w-4xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 leading-tight">
          Craft Effective Links with Our Advanced{' '}
          <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            URL Shortener
          </span>
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Leverage our URL shortener, QR codes, and landing pages to engage your audience and guide them to the right content. 
          Build, modify, and track everything effortlessly within the Atz Connections Platform.
        </p>
      </div>

      {/* Feature Cards Grid - RESPONSIVE */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
        
        {/* Links Card */}
        <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center">
              <Link2 className="w-6 h-6 text-cyan-400" />
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">Links</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Create, manage, and monitor shortened links for streamlined sharing and tracking.
              </p>
              <a 
                href="#" 
                className="inline-flex items-center text-sm font-medium text-cyan-600 hover:underline"
              >
                Get started
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </Card>

        {/* Atz AI Card - RESPONSIVE DOUBLE WIDTH */}
        <Card className="md:col-span-2 p-6 sm:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-purple-500/20 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20">
          <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-start">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg flex-shrink-0">
              <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Atz AI
                </h3>
                <Badge variant="outline" className="border-purple-500/50 text-purple-600 text-xs font-semibold">
                  INTRODUCING
                </Badge>
              </div>
              
              <h4 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3 text-muted-foreground">What's in it?</h4>
              
              <p className="text-sm text-muted-foreground mb-4 sm:mb-6">
                Enhances every link with smart, AI-driven insights and contextual understanding.
              </p>
              
              <Button 
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg"
              >
                Explore AI
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Analytics Card - RESPONSIVE */}
        <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-20 hidden sm:block">
            <div className="absolute top-4 right-4 w-12 h-12 bg-orange-200 dark:bg-orange-900/30 rounded-full flex items-center justify-center animate-float">
              <BarChart3 className="w-6 h-6 text-orange-600" />
            </div>
            <div className="absolute top-16 left-8 w-10 h-10 bg-yellow-200 dark:bg-yellow-900/30 rounded-full flex items-center justify-center animate-float-delay-1">
              <TrendingUp className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="absolute bottom-16 right-8 w-11 h-11 bg-blue-200 dark:bg-blue-900/30 rounded-full flex items-center justify-center animate-float-delay-2">
              <Eye className="w-5 h-5 text-blue-600" />
            </div>
            <div className="absolute bottom-8 left-12 w-9 h-9 bg-green-200 dark:bg-green-900/30 rounded-full flex items-center justify-center animate-float-delay-3">
              <MousePointerClick className="w-4 h-4 text-green-600" />
            </div>
            <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-red-200 dark:bg-red-900/30 rounded-full flex items-center justify-center animate-float">
              <Users className="w-4 h-4 text-red-600" />
            </div>
            <div className="absolute bottom-1/3 right-1/4 w-10 h-10 bg-purple-200 dark:bg-purple-900/30 rounded-full flex items-center justify-center animate-float-delay-1">
              <Target className="w-5 h-5 text-purple-600" />
            </div>
          </div>

          <div className="space-y-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-400" />
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">Analytics</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Maximize power efficiency with Atz through cutting-edge real-time analytics.
              </p>
              <a 
                href="#" 
                className="inline-flex items-center text-sm font-medium text-green-600 hover:underline"
              >
                View analytics
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </Card>

        {/* Branded Domains Card */}
        <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center">
              <Globe className="w-6 h-6 text-blue-400" />
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">Branded Domains</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Customize links with your brand's URL for a seamless and professional online presence.
              </p>
              <a 
                href="#" 
                className="inline-flex items-center text-sm font-medium text-blue-600 hover:underline"
              >
                Learn more
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </Card>

        {/* QR Codes Card */}
        <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center">
              <QrCode className="w-6 h-6 text-cyan-400" />
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">QR Codes</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Develop interactive QR codes for Atz that instantly engage and direct users to desired content.
              </p>
              <a 
                href="#" 
                className="inline-flex items-center text-sm font-medium text-cyan-600 hover:underline"
              >
                See how it works
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </Card>

        {/* Gallery Card - RESPONSIVE TALLER */}
        <Card className="md:row-span-2 p-6 sm:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
          <div className="space-y-4 flex-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-pink-400" />
            </div>

            <div className="flex-1 flex flex-col">
              <h3 className="text-xl font-bold mb-2">Gallery</h3>
              <p className="text-sm text-muted-foreground mb-6">
                A link-in-bio that showcases multiple links on one page for easy redirection.
              </p>
              
              <div className="flex-1 flex items-center justify-center bg-accent/30 rounded-lg p-6 mb-4">
                <div className="space-y-3 w-full">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full" />
                    <div className="flex-1 h-2 bg-muted rounded-full" />
                    <div className="flex-1 h-2 bg-muted rounded-full" />
                  </div>
                  <div className="h-8 bg-muted rounded-lg" />
                  <div className="h-6 bg-muted/70 rounded-lg" />
                  <div className="h-6 bg-muted/70 rounded-lg" />
                  <div className="flex gap-2">
                    <div className="flex-1 h-4 bg-muted/50 rounded" />
                    <div className="flex-1 h-4 bg-muted/50 rounded" />
                    <div className="flex-1 h-4 bg-muted/50 rounded" />
                    <div className="flex-1 h-4 bg-muted/50 rounded" />
                  </div>
                </div>
              </div>
              
              <a 
                href="#" 
                className="inline-flex items-center text-sm font-medium text-pink-600 hover:underline"
              >
                View gallery
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </Card>

      </div>

      {/* Invite Friends Section - RESPONSIVE */}
      <Card className="p-6 sm:p-8 text-center bg-gradient-to-br from-cyan-50/50 to-blue-50/50 dark:from-cyan-950/20 dark:to-blue-950/20 border-cyan-500/20 relative overflow-hidden">
        <div className="max-w-2xl mx-auto relative z-10">
          <div className="flex justify-center mb-6 relative h-16">
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center">
              {[
                'bg-gradient-to-br from-yellow-400 to-orange-500',
                'bg-gradient-to-br from-blue-400 to-cyan-500',
                'bg-gradient-to-br from-purple-400 to-pink-500',
                'bg-gradient-to-br from-green-400 to-emerald-500',
                'bg-gradient-to-br from-red-400 to-pink-500',
                'bg-gradient-to-br from-indigo-400 to-purple-500'
              ].map((gradient, i) => (
                <div
                  key={i}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${gradient} border-3 sm:border-4 border-card shadow-lg -ml-2 sm:-ml-3 first:ml-0 flex items-center justify-center`}
                  style={{ zIndex: 6 - i }}
                >
                  <span className="text-white font-bold text-xs sm:text-sm">
                    {String.fromCharCode(65 + i)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold mb-2">Invite friends</h3>
          <p className="text-sm sm:text-base text-muted-foreground mb-6">
            Invite friends to use link shortener & insights on the <strong>Atz</strong> platform.
          </p>
          
          <Button 
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            Send an invite
          </Button>
        </div>

        {/* Floating Avatars - Hidden on mobile */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          <div className="absolute top-12 left-8 w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 border-4 border-card shadow-xl flex items-center justify-center animate-float">
            <span className="text-2xl">🎨</span>
          </div>
          
          <div className="absolute top-32 left-24 w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 border-4 border-card shadow-xl flex items-center justify-center animate-float-delay-1">
            <span className="text-xl">🚀</span>
          </div>
          
          <div className="absolute bottom-24 left-16 w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-red-500 border-4 border-card shadow-xl flex items-center justify-center animate-float-delay-2">
            <span className="text-lg">💡</span>
          </div>

          <div className="absolute top-16 right-12 w-14 h-14 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 border-4 border-card shadow-xl flex items-center justify-center animate-float-delay-3">
            <span className="text-xl">⚡</span>
          </div>
          
          <div className="absolute top-40 right-28 w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 border-4 border-card shadow-xl flex items-center justify-center animate-float">
            <span className="text-2xl">✨</span>
          </div>
          
          <div className="absolute bottom-20 right-16 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border-4 border-card shadow-xl flex items-center justify-center animate-float-delay-1">
            <span className="text-lg">🎯</span>
          </div>

          <div className="absolute bottom-32 right-32 w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 border-4 border-card shadow-xl flex items-center justify-center animate-float-delay-2">
            <span className="text-base">🔥</span>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard