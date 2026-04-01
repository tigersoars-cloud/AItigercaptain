"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, Loader2 } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { supabase } from "@/lib/supabase"
import { toast } from "sonner"

const formSchema = z.object({
  name: z.string().min(2, { message: "이름은 2글자 이상이어야 합니다." }),
  phone: z.string().regex(/^010-?\d{3,4}-?\d{4}$/, {
    message: "올바른 연락처 형식이 아닙니다 (예: 010-1234-5678)",
  }),
  industry: z.string({
    required_error: "업종을 선택해주세요.",
  }),
  goal: z.string().min(5, { message: "고민을 조금 더 자세히 적어주세요 (5자 이상)." }),
})

interface SelfDiagnosisModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SelfDiagnosisModal({ isOpen, onClose }: SelfDiagnosisModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      industry: "",
      goal: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    try {
      const { error } = await supabase
        .from("leads")
        .insert([
          { 
            name: values.name, 
            phone: values.phone, 
            industry: values.industry, 
            goal: values.goal,
            type: "self_diagnosis"
          }
        ])

      if (error) throw error

      setIsSuccess(true)
      toast.success("신청이 완료되었습니다! 곧 리포트를 발송해 드릴게요.")
      
      // Close after 2 seconds
      setTimeout(() => {
        onClose()
        setIsSuccess(false)
        form.reset()
      }, 2000)

    } catch (error: any) {
      console.error("Submission error:", error)
      toast.error("전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-background border-primary/20">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DialogHeader className="mb-6">
                <DialogTitle className="text-2xl font-bold">AI 도입 자가진단</DialogTitle>
                <DialogDescription>
                  당신의 비즈니스 상황에 딱 맞는 AI 자동화 로드맵을 설계해 드립니다.
                </DialogDescription>
              </DialogHeader>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>성함</FormLabel>
                          <FormControl>
                            <Input placeholder="홍길동" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>연락처</FormLabel>
                          <FormControl>
                            <Input placeholder="010-1234-5678" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="industry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>현재 업종</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="업종을 선택하세요" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="insurance">보험 설계사</SelectItem>
                            <SelectItem value="solo">1인 창업가 / 강사 / 코치</SelectItem>
                            <SelectItem value="enterprise">기업 AI 도입 담당자</SelectItem>
                            <SelectItem value="other">기타 비즈니스</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="goal"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>가장 큰 고민거리는 무엇인가요?</FormLabel>
                        <FormControl>
                          <Input placeholder="예: 고객 발굴이 너무 힘들어요, 반복 업무가 너무 많아요 등" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-12 font-bold text-lg mt-6 bg-primary hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> 분석 중...</>
                    ) : (
                      "맞춤형 리포트 받기"
                    )}
                  </Button>
                </form>
              </Form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 flex flex-col items-center justify-center text-center"
            >
              <CheckCircle className="w-16 h-16 text-primary mb-6 animate-bounce" />
              <h3 className="text-2xl font-bold mb-2">분석 완료!</h3>
              <p className="text-muted-foreground">
                입력하신 정보로 최적의 로드맵을 생성하고 있습니다.<br />
                잠시 후 연락처로 PDF 리포트를 보내드릴게요.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
