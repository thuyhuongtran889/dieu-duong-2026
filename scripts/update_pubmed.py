import json, os, time, urllib.parse, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
QUERIES={
 "hoi-suc-cap-cuu":"(cardiac arrest OR cardiopulmonary resuscitation OR anaphylaxis OR acute respiratory failure) AND (guideline OR systematic review OR nursing)",
 "nhi-khoa":"(pediatrics OR child OR infant) AND (emergency care OR nursing OR clinical guideline)",
 "cham-soc-vet-thuong":"(wound care OR wound healing OR pressure injury) AND (nursing OR guideline OR systematic review)",
 "ho-hap-nhi":"(child OR pediatric) AND (pneumonia OR bronchiolitis OR asthma OR respiratory distress) AND (guideline OR systematic review)",
 "tieu-hoa-nhi":"(child OR pediatric) AND (gastroenteritis OR diarrhea OR dehydration OR oral rehydration) AND (guideline OR systematic review)"
}
BASE="https://eutils.ncbi.nlm.nih.gov/entrez/eutils/"
def get(url):
 req=urllib.request.Request(url,headers={"User-Agent":"DieuDuong2026LearningLibrary/1.0"})
 with urllib.request.urlopen(req,timeout=45) as r:return r.read()
def main():
 records={}
 for topic,term in QUERIES.items():
  params={"db":"pubmed","term":term,"retmax":"8","sort":"date","datetype":"pdat","reldate":"365","retmode":"json"}
  data=json.loads(get(BASE+"esearch.fcgi?"+urllib.parse.urlencode(params)))
  ids=data.get("esearchresult",{}).get("idlist",[])
  if not ids:continue
  root=ET.fromstring(get(BASE+"efetch.fcgi?"+urllib.parse.urlencode({"db":"pubmed","id":",".join(ids),"retmode":"xml"})))
  for art in root.findall(".//PubmedArticle"):
   pmid=art.findtext(".//PMID","")
   if not pmid:continue
   node=art.find(".//ArticleTitle")
   title=" ".join("".join(node.itertext()).split()) if node is not None else "Untitled"
   abstract=" ".join(" ".join("".join(x.itertext()) for x in art.findall(".//Abstract/AbstractText")).split())
   item={"pmid":pmid,"title":title,"abstract":abstract[:3500],"journal":art.findtext(".//Journal/Title",""),"pubdate":art.findtext(".//PubDate/Year") or art.findtext(".//PubDate/MedlineDate",""),"url":"https://pubmed.ncbi.nlm.nih.gov/"+pmid+"/","topics":[]}
   if pmid not in records:records[pmid]=item
   if topic not in records[pmid]["topics"]:records[pmid]["topics"].append(topic)
  time.sleep(.4)
 out={"updated_at":datetime.now(timezone.utc).isoformat(timespec="seconds"),"source":"PubMed E-utilities","items":sorted(records.values(),key=lambda x:(x["pubdate"],x["pmid"]),reverse=True)}
 os.makedirs("dao-tao/cap-nhat/data",exist_ok=True)
 with open("dao-tao/cap-nhat/data/pubmed-latest.json","w",encoding="utf-8") as f:json.dump(out,f,ensure_ascii=False,indent=2)
if __name__=="__main__":main()
